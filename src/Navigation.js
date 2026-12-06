import { createContext, useContext } from "react"

// Without a provider, navigation falls back to a full page load.
const NavigationContext = createContext((href) => window.location.assign(href));

/**
 * Lets the app plug in its router, e.g. with react-router:
 *
 *     const navigate = useNavigate();
 *     <NavigationProvider navigate={navigate}>...</NavigationProvider>
 */
export function NavigationProvider({ navigate, children }) {
    return (
        <NavigationContext.Provider value={navigate}>{children}</NavigationContext.Provider>
    );
}

// Absolute URLs (any scheme, or protocol-relative) leave the app.
export function isExternal(href) {
    return /^([a-z][a-z0-9+.-]*:|\/\/)/i.test(href);
}

// Returns a function that navigates to an href: in-app via the provider,
// external URLs with a full page load, and the current page not at all.
export function useNavigate() {
    const navigate = useContext(NavigationContext);
    return (href) => {
        if (isExternal(href)) {
            window.location.assign(href);
        }
        else if (href !== window.location.pathname + window.location.search) {
            navigate(href);
        }
    };
}
