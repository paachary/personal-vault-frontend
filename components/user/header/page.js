export default function UserHeaderPage({ fullName, ...props }) {
    return (
        <div className="header-title" {...props}>
            <h1>Welcome {fullName}</h1>
        </div>
    );
}
