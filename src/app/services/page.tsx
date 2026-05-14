import { getMarkdownFile } from '@/lib/markdown'
import type { Metadata } from 'next'

export async function generateMetadata(): Promise<Metadata> {
  const data = await getMarkdownFile('pages/services.md')
  return {
    title: data.title,
    description: 'Explore our services',
  }
}

export default async function ServicesPage() {
  const data = await getMarkdownFile('pages/services.md')

  return (
    <article className="py-12 px-4 md:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="prose prose-lg max-w-none prose-h1:text-4xl prose-h1:font-bold prose-h1:mb-8 prose-h2:text-2xl prose-h2:font-bold prose-h2:mt-8 prose-h2:mb-4 prose-h3:text-xl prose-h3:font-semibold prose-h3:mt-6">
          <div dangerouslySetInnerHTML={{ __html: data.content }} />
        </div>
      </div>
    </article>
  )
}
