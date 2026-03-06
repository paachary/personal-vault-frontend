import AllUsersData from "@/components/data-fetching.js/all-users-data";
import DisplayAllUsersPage from "@/components/user/admin/display-all-users";

export default function AdminHomePage({}) {
    return (
        <>
            <AllUsersData />
            <DisplayAllUsersPage />
        </>
    );
}
