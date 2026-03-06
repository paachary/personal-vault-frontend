import Image from "next/image";

import classes from "./login-img.module.css";

const LoginImagePage = () => {
    return (
        <div className={classes["login-image"]}>
            <Image
                src="/cybersecurity-concept-illustration.jpg"
                width={250}
                height={250}
                priority
                alt="Secure Login"
            />
        </div>
    );
};

export default LoginImagePage;
