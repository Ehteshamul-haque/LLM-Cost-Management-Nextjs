import { Footer } from "antd/es/layout/layout";

export default function FooterComp() {
    return (
        <Footer
            style={{
                textAlign: "center",
            }}
        >
            Next Js © {new Date().getFullYear()} 
        </Footer>
    );
}
