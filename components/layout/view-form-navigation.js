import ButtonComponent from "../common/button/button";
import NavigationLink from "@/components/navigation/nav-link";
import { useRouter } from "next/navigation";

export function ViewFormNavigation({ item, pk, children }) {
    const router = useRouter();

    function handleOnClick() {
        router.push(`../${item}`);
    }
    return (
        <form method="post">
            {children}
            <div className="btn-container">
                <ButtonComponent
                    title="Back"
                    btnType="back"
                    type="button"
                    onClick={handleOnClick}
                />
                <NavigationLink
                    type="button"
                    btnType="update"
                    href={`/personal-details/${item}/edit?search=${pk}`}
                    title="Update"
                ></NavigationLink>
                <NavigationLink
                    type="button"
                    btnType="delete"
                    href={`/personal-details/${item}/delete?search=${pk}`}
                    title="Delete"
                ></NavigationLink>
            </div>
        </form>
    );
}
