# hartmut.js

## About
`hartmut.js` is the React component library
that implements the building blocks of [www.hartmutschnepel.de](https://www.hartmutschnepel.de).
It is heavily inspired by [Zenphoto](https://www.zenphoto.org/)
and a theme based on [Photo Gallery Templates](http://stopdesign.com/templates/photos/)
by Douglas Bowman of Stopdesign,
but is continuously developed further to fit our own specific requirements.

## Getting started
`hartmut.js` can be installed from NPM:
```
npm install @trbl.io/hartmut
```

It needs React 16.14 or later and a bundler that handles CSS and image imports.

### Navigation
`Link` and the arrow-key navigation of `PhotoView.Previous`/`PhotoView.Next`
do a full page load by default.
To navigate client-side instead, pass your router's navigate function to `NavigationProvider`,
e.g. with React Router:
```jsx
import { useNavigate } from "react-router"
import { NavigationProvider } from "@trbl.io/hartmut"

function App() {
    const navigate = useNavigate();
    return (
        <NavigationProvider navigate={navigate}>
            ...
        </NavigationProvider>
    );
}
```

### Development
`npm run build` compiles `src/` into `dist/`; it also runs before `npm publish`.

More documentation can be found on [the homepage](https://hartmutjs.trbl.io).

## License
`hartmut.js` is made available under the [CC BY-NC-SA 2.5](https://creativecommons.org/licenses/by-nc-sa/2.5/) license.</p>
