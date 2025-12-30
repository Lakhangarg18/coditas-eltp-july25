

// rules
// 1. component names MUST be CapitalCamelCased - lowercase tags are reserved for pure HTML tags
// 2. MUST have a way to return/render html(JSX)
// 3. MUST return only 1 tag/element/jsx
// <></> are fragments -> allow you to have parent elem without rendering a tag

import { Component, Fragment, type ReactNode } from "react";

const App = () => {
    return (
        <>
            <p>this is the App Component (functional)</p>
            <p>this is second P tag</p>
            <Friend />
        </>
    )
}

export class AppComponent extends Component {
    render(): ReactNode {
        return (
            <Fragment>
                <p>this is the App Component (Class Based)</p>
                <p>this is second P tag</p>
                <Friend />
            </Fragment>
        )
    }
}

const Friend = () => {
    return (
        <div>
            <FriendName />
            <FriendContact />
        </div>
    )
}

const FriendName = () => <h2>Sayali</h2>
const FriendContact = () => <span>1234567890</span>

export default App;