import { NextRequest, NextResponse } from "next/server";

const markdown = `# FluentDay — Speak English with confidence

FluentDay helps learners build English fluency through short speaking challenges, vocabulary exercises, and interactive practice tools. Practice uses predefined prompts and browser-native features; FluentDay is not an AI tutor.

## Practice tools
- [All tools](https://englishfluencytool.in/tools)
- [Word to Sentence Challenge](https://englishfluencytool.in/tools/word-to-sentence)
- [Random Word Speaking](https://englishfluencytool.in/tools/random-word-speaking)
- [Speak on a Topic](https://englishfluencytool.in/tools/speak-on-a-topic)
- [Sentence Builder](https://englishfluencytool.in/tools/sentence-builder)
- [Question Answer Challenge](https://englishfluencytool.in/tools/question-answer)
- [Tongue Twister Practice](https://englishfluencytool.in/tools/tongue-twisters)
- [Picture Description](https://englishfluencytool.in/tools/picture-description)
- [Hindi to English Practice](https://englishfluencytool.in/tools/hindi-to-english)

## Site information
- [About](https://englishfluencytool.in/about)
- [Contact](https://englishfluencytool.in/contact)
- [Terms](https://englishfluencytool.in/terms)
- [Sitemap](https://englishfluencytool.in/sitemap.xml)
- [LLM usage guide](https://englishfluencytool.in/llms.txt)
`;

export function middleware(request: NextRequest) {
  const isMarkdownRequest = request.nextUrl.pathname === "/index.md" || (request.nextUrl.pathname === "/" && request.headers.get("accept")?.toLowerCase().includes("text/markdown"));
  if (isMarkdownRequest) return new Response(markdown, { headers: { "Content-Type": "text/markdown; charset=utf-8", Link: '<https://englishfluencytool.in/llms.txt>; rel="describedby"; type="text/plain", <https://englishfluencytool.in/index.md>; rel="alternate"; type="text/markdown", <https://englishfluencytool.in/>; rel="canonical"', "Cache-Control": "public, max-age=3600" } });
  const response = NextResponse.next();
  if (request.nextUrl.pathname === "/") response.headers.set("Link", '<https://englishfluencytool.in/llms.txt>; rel="describedby"; type="text/plain", <https://englishfluencytool.in/index.md>; rel="alternate"; type="text/markdown", <https://englishfluencytool.in/>; rel="canonical"');
  return response;
}

export const config = { matcher: ["/", "/index.md"] };
