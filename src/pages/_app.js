import "@/styles/globals.css";
import { SessionProvider } from "next-auth/react";
import { useRouter } from "next/router";

// App.getInitialProps = async (ctx) => {
//     const res = await fetch("https://api.github.com/repos/vercel/next.js");
//     const json = await res.json();
//     return { stars: json.stargazers_count };
// };

// export const getStaticProps = async (context) => {
//     const res = await fetch("https://api.github.com/repos/vercel/next.js");
//     const repo = await res.json();
//     return { props: { repo } };
// };

export default function App({ Component, pageProps: { session, ...pageProps } }) {
    const router = useRouter();
    const checkPathExcluded = () => {
        if (
            router.pathname == "/[index]" ||
            (router.pathname == "/" && router?.query?.s !== undefined) ||
            router.pathname == "/fortified-portal" ||
            router.pathname == "/login" ||
            router.pathname == "/dashboard"
        ) {
            return false;
        } else return true;
    };
    return (
        <SessionProvider session={session}>
            <Component {...pageProps} />
        </SessionProvider>
    );
}
