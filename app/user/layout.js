import Navigation from "@/components/navigation/navigation";

function UserLayoutPage({ children }) {
    return (
        <>
            <Navigation />
            {children}
        </>
    );
}
export default UserLayoutPage;
