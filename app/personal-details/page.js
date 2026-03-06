import DataFetching from "@/components/data-fetching.js/page";

function DashboardPage({ children }) {
    return (
        <>
            <DataFetching />
            {children}
        </>
    );
}

export default DashboardPage;
