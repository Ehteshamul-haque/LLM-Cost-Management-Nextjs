import { Button } from "antd";
import { signOut } from "next-auth/react";
import { redirect } from "next/navigation";

export default function Logout() {
    const triggerLogout = () => {
        signOut();
        // redirect("/");
    };
    return (
        <>
            <Button onClick={triggerLogout}>Logout</Button>
        </>
    );
}
