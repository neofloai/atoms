import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';

import { FEEDBACK_TYPES } from '@/src/review/core/vocabulary';

import { CodeBlock } from '../_components/CodeBlock';
import { TryReview } from './TryReview';

export const metadata = {
  title: 'Client review — Atoms',
  description:
    'Send a demo, get feedback drawn on it: review mode in an Atoms app, the PDF report and the handoff Claude Code works through, and how production stays free of it.',
};

const TOOLS: readonly [string, string, string][] = [
  ['Rectangle', 'R', 'Drag a box round something. Selected when review mode turns on.'],
  ['Circle', 'O', 'Drag an ellipse round something.'],
  ['Arrow', 'A', '"Move this there". Drawn with a circle, both shapes belong to one item.'],
  ['Pen', 'D', 'Freehand: underline, cross out, circle loosely.'],
  ['Pin', 'P', 'A numbered dot on one spot.'],
  ['Note', 'N', 'Feedback about the page or the whole app, with nothing drawn.'],
  ['Browse', 'V', 'Use the app normally: open a menu or a dialog, go to the next page.'],
];

const BUILDS: readonly [string, string, string][] = [
  ['Demo, for the client', '`npm run build:review`, or `ATOMS_REVIEW=on npm run build`', 'The app and review mode'],
  ['Production', '`npm run build`', 'The app only. A production build that contains review mode fails'],
];

const viteConfig = `// vite.config.ts
import { atomsReview } from '@neofloai/atoms/review/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), atomsReview()],
});`;

const scripts = `"dev:review": "vite --mode review",
"build:review": "tsc -b && vite build --mode review"`;

const hosts = `// Review mode stays dormant on any other host.
atomsReview({ hosts: ['*.vercel.app', 'demo.neoflo.ai'] })`;

const handoff = `acme-portal-review-2026-12-17/
  REVIEW.md          every item: page, element, words, screenshot
  review.json        the same, versioned, for tools
  screenshots/       one per item, the drawing and its number on it`;

const prompt = 'Work through acme-portal-review-2026-12-17/REVIEW.md.';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Stack spacing={2.5} sx={{ maxWidth: 760 }}>
      <Typography variant="h5" sx={{ fontWeight: 700 }}>
        {title}
      </Typography>
      {children}
    </Stack>
  );
}

function Rows({ head, rows }: { head: readonly string[]; rows: readonly (readonly string[])[] }) {
  return (
    <Table size="small">
      <TableHead>
        <TableRow>
          {head.map((cell) => (
            <TableCell key={cell}>{cell}</TableCell>
          ))}
        </TableRow>
      </TableHead>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row[0]}>
            {row.map((cell, i) => (
              <TableCell key={i}>{cell.startsWith('`') ? <code>{cell.replace(/`/g, '')}</code> : cell}</TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export default function ReviewPage() {
  return (
    <Container maxWidth="lg" disableGutters>
      <Stack spacing={6}>
        <Stack spacing={2}>
          <Typography variant="overline" color="text.secondary">
            Getting started
          </Typography>
          <Typography variant="h3" sx={{ fontWeight: 700 }}>
            Client review
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 760 }}>
            Send a demo and get feedback drawn on it. The client turns on review mode, draws round what they mean, writes
            what they want and saves. When they are done they export a PDF report for their own team and a file Claude
            Code works through. Their notes stay in their browser until they export.
          </Typography>
          <TryReview />
        </Stack>

        <Divider />

        <Section title="How a client reviews">
          <Typography variant="body2" color="text.secondary">
            The Review button sits bottom right in every review build (Shift+R does the same). The first time, it asks
            for a name. Then the screen becomes a canvas with Rectangle selected: draw, and a card opens beside the
            drawing for the words.
          </Typography>
          <Rows head={['Tool', 'Key', 'For']} rows={TOOLS} />
          <Typography variant="body2" color="text.secondary">
            Each item has a type, {FEEDBACK_TYPES.map((t) => t.label).join(', ')}, and a priority: Must have, Should
            have or Nice to have. A Wording item records the text on the page and the text wanted. Keep records what
            works, so a later change does not remove it. Saved items become numbered markers that stay on their element
            as the page scrolls and resizes; the list (L) has every item, by page.
          </Typography>
        </Section>

        <Divider />

        <Section title="What they export">
          <Typography variant="body2" color="text.secondary">
            <strong>PDF report</strong>, for the client&apos;s team: a cover with the counts, a table of every item, then
            one section per page with each screenshot and the drawing on it. It opens print-ready; the browser&apos;s
            Save as PDF writes the file.
          </Typography>
          <Typography variant="body2" color="text.secondary">
            <strong>File for the developers</strong>, a <code>.zip</code>:
          </Typography>
          <CodeBlock>{handoff}</CodeBlock>
          <Typography variant="body2" color="text.secondary">
            Unzip it at the project root and give Claude Code one line. <code>REVIEW.md</code> carries its own
            instructions: Must have first, each element found by its page, its component names and its text, Keep
            items never touched, and a Question answered rather than coded.
          </Typography>
          <CodeBlock>{prompt}</CodeBlock>
          <Typography variant="body2" color="text.secondary">
            <strong>Copy as text</strong> puts the items on the clipboard as Markdown, for Slack or email.
          </Typography>
        </Section>

        <Divider />

        <Section title="Set it up">
          <Typography variant="body2" color="text.secondary">
            Apps started from the Atoms templates already have this. In another Vite app, add the plugin and two
            scripts. Nothing in <code>src/</code> imports review mode: the plugin adds it to review builds and to
            nothing else.
          </Typography>
          <CodeBlock>{viteConfig}</CodeBlock>
          <CodeBlock>{scripts}</CodeBlock>
        </Section>

        <Divider />

        <Section title="Demo and production">
          <Typography variant="body2" color="text.secondary">
            The build decides, not the running app. The same code is built twice and each build goes to its own URL, so
            production has no review code at all, not merely review code switched off.
          </Typography>
          <Rows head={['Deployment', 'Built with', 'Contains']} rows={BUILDS} />
          <Typography variant="body2" color="text.secondary">
            On Vercel or Netlify, set <code>ATOMS_REVIEW=on</code> for Preview deployments only: every preview becomes a
            review link and the production domain never is. If a review build is deployed by mistake, the Review button
            shows on it straight away. The <code>hosts</code> option is a second guard:
          </Typography>
          <CodeBlock>{hosts}</CodeBlock>
        </Section>
      </Stack>
    </Container>
  );
}
