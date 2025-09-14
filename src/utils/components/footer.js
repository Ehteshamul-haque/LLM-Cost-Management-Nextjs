import { Footer } from "antd/es/layout/layout";

export default function FooterComp() {
    return (
        <Footer
            style={{
                textAlign: "center",
            }}
        >
            Creative Engine © {new Date().getFullYear()} -- Crafted @ Unibots
        </Footer>
    );
}
