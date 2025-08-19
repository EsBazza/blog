import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
 
export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>I am a BS Information Technology student at the University of the Assumption, finds joy in both gaming and sleeping. "Self Control" by Frank Ocean is one of my favorite songs, and a slice of blueberry cheesecake is necessary for me to function. Five years from now, I see myself as a Junior Software Developer at a great IT company and doing pretty good with my life.</p>
        <p>(This is a sample website - you’ll be building a site like this on <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)</p>
      </section>
    </Layout>
  );
}