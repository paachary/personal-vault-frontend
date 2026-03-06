import Link from "next/link";

import ButtonComponent from "@/components/common/button/button";

const NavigationLink = ({ type, btnType, title, href, ...restProps }) => {
    return (
        <div {...restProps}>
            <ButtonComponent type={type} btnType={btnType}>
                <Link href={href}>{title}</Link>
            </ButtonComponent>
        </div>
    );
};

export default NavigationLink;
