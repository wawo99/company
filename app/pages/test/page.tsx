import React from "react";
import ReactMarkdown from "react-markdown";
import rehypePrism from "rehype-prism-plus";
import "prismjs/themes/prism-tomorrow.css";

const markdownText = `
  # 안녕하세요!
  저는 **React**에서 마크다운을 렌더링하고 있어요.
  - 쉽고
  - 빠르고
  - 깔끔해요!

  \`\`\`js {1,3}
  function hello() {
    console.log("Hello, world!");
    return true;
  }
  \`\`\`

`;

export default function page() {
  return (
    <main>
      <ReactMarkdown rehypePlugins={[rehypePrism]}>
        {markdownText}
      </ReactMarkdown>
    </main>
  );
}
