// import { getServerSession } from "next-auth";
import { getSession, useSession } from "next-auth/react";
import LoginForm from "@/utils/components/forms/loginForm";

export async function getServerSideProps(ctx) {
    const res = ctx.res;
    const session = await getSession(ctx);
    if (session) {
        res.writeHead(307, { location: `/home` });
        res.end();
    }
    return { props: { getSession: session } };
}

export default function Dashboard() {
    return <LoginForm />;
}
