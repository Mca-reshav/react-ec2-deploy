import { Link } from "react-router-dom"

export const PageNotFound = () => {
    return (
        <>
            <h2>Page not found</h2>
            <Link to='/login'>Go to login</Link>
        </>
    )
}