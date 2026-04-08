"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Components } from "react-markdown";

const components: Components = {
  // Wrap ACTION paragraphs in callout box
  p({ children, ...props }) {
    const text = typeof children === "string" ? children : "";
    const childArray = Array.isArray(children) ? children : [children];

    // Check if paragraph starts with bold "ACTION:"
    const firstChild = childArray[0];
    const isAction =
      (typeof firstChild === "object" &&
        firstChild !== null &&
        "props" in firstChild &&
        typeof firstChild.props?.children === "string" &&
        firstChild.props.children.startsWith("ACTION:")) ||
      text.startsWith("ACTION:");

    if (isAction) {
      return (
        <div className="action-callout">
          <p {...props}>{children}</p>
        </div>
      );
    }

    return <p {...props}>{children}</p>;
  },
};

export function MarkdownContent({ content }: { content: string }) {
  return (
    <div className="prose-vault">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {content}
      </ReactMarkdown>
    </div>
  );
}
