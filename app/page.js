import DataFetching from "@/components/data-fetching.js/page";
import NavUserHeaderPage from "@/components/layout/nav-userheader-page";

function HomePage() {
    return (
        <>
            <NavUserHeaderPage />
            <DataFetching />
        </>
    );
}
export default HomePage;
