import React from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism'

export function MarkdownRender({ content }) {
  if (!content) return null

  // Название языка -> отображаемое расширение
  const getLanguageLabel = (language) => {
    const languages = {
      javascript: 'JS',
      js: 'JS',

      typescript: 'TS',
      ts: 'TS',

      python: 'PY',
      py: 'PY',

      cpp: 'CPP',
      'c++': 'CPP',

      c: 'C',

      csharp: 'CS',
      'c#': 'CS',
      cs: 'CS',

      java: 'JAVA',

      kotlin: 'KT',

      php: 'PHP',

      ruby: 'RB',
      rb: 'RB',

      go: 'GO',

      rust: 'RS',
      rs: 'RS',

      swift: 'SWIFT',

      html: 'HTML',

      css: 'CSS',

      scss: 'SCSS',

      sass: 'SASS',

      json: 'JSON',

      xml: 'XML',

      yaml: 'YAML',
      yml: 'YAML',

      markdown: 'MD',
      md: 'MD',

      bash: 'SH',
      shell: 'SH',
      sh: 'SH',

      sql: 'SQL',

      dockerfile: 'DOCKER',

      plaintext: 'TXT',
      text: 'TXT',
      txt: 'TXT',

      nginx: 'NGINX',

      graphql: 'GRAPHQL',

      vue: 'VUE',

      jsx: 'JSX',

      tsx: 'TSX',
    }

    return languages[language?.toLowerCase()] || language?.toUpperCase() || 'CODE'
  }

  return (
    <div className="prose max-w-none dark:prose-invert">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          // ========================================
          // ЗАГОЛОВКИ
          // ========================================

          h1: ({ node, ...props }) => (
            <h1
              className="text-[28px] font-bold mb-4 mt-6"
              {...props}
            />
          ),

          h2: ({ node, ...props }) => (
            <h2
              className="text-[24px] font-semibold mb-3 mt-5"
              {...props}
            />
          ),

          h3: ({ node, ...props }) => (
            <h3
              className="text-[20px] font-semibold mb-2 mt-4"
              {...props}
            />
          ),

          // ========================================
          // ОБЫЧНЫЙ ТЕКСТ
          // ========================================

          p: ({ node, ...props }) => (
            <p
              className="text-[16px] leading-relaxed mb-3"
              {...props}
            />
          ),

          // ========================================
          // СПИСКИ
          // ========================================

          ul: ({ node, ...props }) => (
            <ul
              className="text-[16px] list-disc list-inside mb-3 pl-4"
              {...props}
            />
          ),

          ol: ({ node, ...props }) => (
            <ol
              className="text-[16px] list-decimal list-inside mb-3 pl-4"
              {...props}
            />
          ),

          li: ({ node, ...props }) => (
            <li
              className="mb-1"
              {...props}
            />
          ),

          // ========================================
          // ССЫЛКИ
          // ========================================

          a: ({ node, ...props }) => (
            <a
              {...props}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            />
          ),

          // ========================================
          // ЖИРНЫЙ ТЕКСТ
          // ========================================

          strong: ({ node, ...props }) => (
            <strong
              className="font-bold"
              {...props}
            />
          ),

          // ========================================
          // БЛОК КОДА
          // ========================================

          pre: ({ children }) => {
            const child = React.Children.toArray(children)[0]

            // Если внутри pre нет code
            if (!React.isValidElement(child)) {
              return (
                <pre className="my-3">
                  {children}
                </pre>
              )
            }

            const className = child.props.className || ''

            // Получаем язык из:
            // language-javascript
            // language-python
            // language-cpp
            // и т.д.
            const match = /language-([\w+#-]+)/.exec(className)

            const language = match ? match[1] : 'text'

            const languageLabel = getLanguageLabel(language)

            const code = String(
              child.props.children || ''
            ).replace(/\n$/, '')

            return (
              <div
                className="my-3 rounded-lg overflow-hidden bg-white"
                style={{
                  border: '1px solid #e3e3e3',
                }}
              >
                {/* ========================================
                    ВЕРХНЯЯ ПАНЕЛЬ БЛОКА КОДА
                    ======================================== */}

                <div
                  className="flex items-center px-4"
                  style={{
                    height: '36px',
                    background: '#ffffff',
                    borderBottom: '1px solid #e3e3e3',
                    fontSize: '12px',
                    fontWeight: 500,
                    color: '#6b7280',
                    fontFamily:
                      'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                  }}
                >
                  {languageLabel}
                </div>

                {/* ========================================
                    САМ КОД
                    ======================================== */}

                <SyntaxHighlighter
                  style={oneLight}
                  language={language}
                  PreTag="div"
                  customStyle={{
                    margin: 0,
                    padding: '16px',

                    background: '#ffffff',

                    // Именно 14px
                    fontSize: '14px',

                    lineHeight: 1.5,

                    fontFamily:
                      'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',

                    fontWeight: 400,

                    border: 'none',
                    borderRadius: 0,
                  }}
                  codeTagProps={{
                    style: {
                      fontSize: '14px',
                      lineHeight: 1.5,

                      fontFamily:
                        'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',

                      fontWeight: 400,
                    },
                  }}
                  wrapLines={true}
                  lineProps={{
                    style: {
                      backgroundColor: 'transparent',
                      display: 'block',

                      fontSize: '14px',
                      lineHeight: 1.5,

                      fontWeight: 400,
                    },
                  }}
                >
                  {code}
                </SyntaxHighlighter>
              </div>
            )
          },

          // ========================================
          // INLINE-КОД
          // ========================================

          code: ({ node, className, children, ...props }) => {
            return (
              <code
                className="bg-[#e3e3e3] px-1.5 py-0.5 rounded text-[14px] font-mono font-normal"
                {...props}
              >
                {children}
              </code>
            )
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}