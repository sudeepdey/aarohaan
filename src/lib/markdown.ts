import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { remark } from 'remark'
import remarkHtml from 'remark-html'
import remarkGfm from 'remark-gfm'

const contentDir = path.join(process.cwd(), 'src/content')

export interface MarkdownData {
  title?: string
  slug?: string
  content: string
  [key: string]: any
}

export async function getMarkdownFile(filePath: string): Promise<MarkdownData> {
  const fullPath = path.join(contentDir, filePath)
  const fileContents = fs.readFileSync(fullPath, 'utf8')
  
  const { data, content } = matter(fileContents)
  
  const processedContent = await remark()
    .use(remarkGfm)
    .use(remarkHtml)
    .process(content)
  
  return {
    ...data,
    content: processedContent.toString(),
  }
}

export function getAllMarkdownFiles(dir: string): string[] {
  const fullPath = path.join(contentDir, dir)
  const files = fs.readdirSync(fullPath)
  
  return files
    .filter(file => file.endsWith('.md'))
    .map(file => file.replace(/\.md$/, ''))
}
