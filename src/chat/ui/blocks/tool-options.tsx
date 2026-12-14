import { createContext, useContext, type ReactNode } from 'react';
import type { ToolCallData } from '../../blocks/parsers';
import type { ChatBlock } from '../../core/store/types';

/** What a tool-card view is given: the parsed call, and the blocks it came from. */
export interface ToolCallViewProps {
  data: ToolCallData;
  /** `block.data` is the call as it came on the wire, `block.toolResult?.data` its result. */
  block: ChatBlock;
}

/** A view of your own in the tool card's switch. */
export interface ToolCallViewDefinition {
  /** Unique among the card's views. `readable` and `json` name the built-in ones. */
  id: string;
  /** The view's name in the switch. */
  label: string;
  render: (props: ToolCallViewProps) => ReactNode;
}

/**
 * The built-in views. `readable` is the rows the card has always shown: the inputs, what the
 * tool returned, any error and a debug trace. `json` is the call and its result as they came, as
 * a tree.
 */
export type ToolCallBuiltInView = 'readable' | 'json';

export type ToolCallView = ToolCallBuiltInView | ToolCallViewDefinition;

export interface ToolCallOptions {
  /**
   * The views a tool card offers, in the switch's order; a card opens on the first. With two or
   * more the card shows a switch, with one it shows that view alone: `['readable']` is the card
   * without the tree.
   * @default ['readable', 'json']
   */
  views?: readonly ToolCallView[];
}

const NO_OPTIONS: ToolCallOptions = {};
const ToolCallOptionsContext = createContext<ToolCallOptions>(NO_OPTIONS);

/**
 * Gives the tool cards below it their options. `<AgenticChat toolCalls={...}>` sets it, so it is
 * only needed in a chat assembled from the headless layer.
 */
export function ToolCallOptionsProvider({
  options,
  children,
}: {
  options?: ToolCallOptions;
  children: ReactNode;
}): ReactNode {
  return <ToolCallOptionsContext.Provider value={options ?? NO_OPTIONS}>{children}</ToolCallOptionsContext.Provider>;
}

/** The tool-card options in effect: the nearest `ToolCallOptionsProvider`'s, or none. */
export function useToolCallOptions(): ToolCallOptions {
  return useContext(ToolCallOptionsContext);
}
