import { NeofloThemeProvider } from '@/src/theme/ThemeProvider';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AgenticChat, JsonTree, type ToolCallOptions } from '@/src/chat/index';
import { createMockAdapter } from '@/src/chat/mock';

const searchResult = {
  result_count: 2,
  results: [
    { title: 'INV-1042', snippet: 'Acme Corp · 12,400 · open', url: null, score: 0.92 },
    { title: 'INV-1051', snippet: 'Acme Corp · 9,850 · open', url: null, score: 0.87 },
  ],
};

async function openSearchCard(toolCalls?: ToolCallOptions) {
  const adapter = createMockAdapter({
    latency: 0,
    speed: 0,
    includeDefaultScenarios: false,
    scenarios: [
      {
        name: 'search',
        match: () => true,
        run: async (writer) => {
          await writer.tool('search_v2', { query: 'Acme' }, searchResult, { title: 'Search V2', durationMs: 0 });
        },
      },
    ],
  });
  render(
    <NeofloThemeProvider defaultMode="light">
      <div style={{ height: 800 }}>
        <AgenticChat adapter={adapter} persistence={false} refreshOnFocus={false} {...(toolCalls ? { toolCalls } : {})} />
      </div>
    </NeofloThemeProvider>,
  );
  const input = await screen.findByRole('textbox', { name: 'Message' });
  fireEvent.change(input, { target: { value: 'Which Acme invoices are open?' } });
  fireEvent.keyDown(input, { key: 'Enter' });
  fireEvent.click(await screen.findByRole('button', { name: 'Search V2' }, { timeout: 4000 }));
}

describe('tool card views', () => {
  it('opens on the readable rows, with the JSON tree of the call and its result a switch away', async () => {
    await openSearchCard();
    expect(screen.getByRole('group', { name: 'View' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Readable' }).getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByText('2 results')).toBeTruthy();
    expect(screen.queryByText('call:')).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'JSON' }));
    expect(await screen.findByText('call:')).toBeTruthy();
    expect(screen.getByText('result:')).toBeTruthy();
    // A null http_trace says nothing about the call, so it is left out.
    expect(screen.queryByText('http_trace:')).toBeNull();

    // A field the readable rows leave out is a fold or two away.
    const results = screen.getByRole('button', { name: /results/ });
    expect(results.getAttribute('aria-expanded')).toBe('false');
    fireEvent.click(results);
    fireEvent.click(screen.getByRole('button', { name: /^0:/ }));
    expect(screen.getByText('score:')).toBeTruthy();
    expect(screen.getByText('0.92')).toBeTruthy();
  });

  it("shows one view without a switch: ['readable'] is the card without the tree", async () => {
    await openSearchCard({ views: ['readable'] });
    expect(screen.queryByRole('group', { name: 'View' })).toBeNull();
    expect(screen.getByText('2 results')).toBeTruthy();
    expect(screen.queryByText('call:')).toBeNull();
  });

  it('opens on a view of your own when it comes first, and shows a repeated id once', async () => {
    await openSearchCard({
      views: [
        { id: 'titles', label: 'Titles', render: ({ data }) => <p>{data.results?.map((r) => r.title).join(', ')}</p> },
        'json',
        'json',
      ],
    });
    const group = screen.getByRole('group', { name: 'View' });
    expect(Array.from(group.querySelectorAll('button')).map((b) => b.textContent)).toEqual(['Titles', 'JSON']);
    expect(screen.getByText('INV-1042, INV-1051')).toBeTruthy();
  });
});

describe('<JsonTree>', () => {
  const renderTree = (value: unknown, depth?: number) =>
    render(
      <NeofloThemeProvider defaultMode="light">
        <JsonTree value={value} {...(depth === undefined ? {} : { defaultExpandDepth: depth })} />
      </NeofloThemeProvider>,
    );

  it('folds each branch open and closed, and reads JSON held in a string as data', () => {
    renderTree({ body: '{"vendor":{"name":"Acme"}}' });
    const body = screen.getByRole('button', { name: /body/ });
    expect(body.getAttribute('aria-expanded')).toBe('false');
    fireEvent.click(body);
    expect(body.getAttribute('aria-expanded')).toBe('true');
    expect(screen.getByText('vendor:')).toBeTruthy();
    fireEvent.click(body);
    expect(body.getAttribute('aria-expanded')).toBe('false');
  });

  it('lists the first hundred entries of a long list and shows the rest on request', () => {
    renderTree(Array.from({ length: 130 }, (_, i) => i));
    expect(screen.getByText('[ 130 items ]')).toBeTruthy();
    expect(screen.queryByText('129:')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Show 30 more' }));
    expect(screen.getByText('129:')).toBeTruthy();
  });
});
