# Intro to React

### 1. Hello world

* Checkout to `01-hello-world`
* Run `yarn` and `yarn dev`
* You only need to modify `src/pages/App.tsx`
* Use the following JSX to render a “Hello world” text:

```html
 <div>
    <h1>Hello world!</h1>
 </div>
```
---
* Exercise branch: [01-hello-world](../../tree/01-hello-world)
<details>
  <summary>Solution branch</summary>
  <a href="../../tree/02-tv-shows-list">02-tv-shows-list</a>
</details>

### 2. TV Shows list

* Add the `show.json` file inside the `src/assets/` folder
* Create a `components` folder inside `src/`
* Create a `ShowsList` component and a `ShowItem` component
* Sort the list by name
* Rating logic: 5 stars (>=8.5), 4 stars (>=7 &&< <8.5), 3 stars (>=6 &&<7), 2 stars (>=4 && <6), 1 star(>=1 && <4)
* See the design inspiration:

![](./images/2.jpg)

---
* Exercise branch: [02-tv-shows-list](../../tree/02-tv-shows-list)
<details>
  <summary>Solution branch</summary>
  <a href="../../tree/03-add-state">03-add-state</a>
</details>

### 3. Add state

* Update the `ShowItem` function component and add the state `isExpanded`
* Show the first 8 words of the TV Show overview and a "+" button if `isExpanded = false`
* Show the entire TV Show overview and a "-" button if `isExpanded = true`
* See the design inspiration:

![](./images/3.jpg)

---
* Exercise branch: [03-add-state](../../tree/03-add-state)
<details>
  <summary>Solution branch</summary>
  <a href="../../tree/05-interacting">04-interacting</a>
</details>


### 4. Interacting
* Make the "+/-" button clickable to expand or collapse a `ShowItem`
* Add an `input` to your app
* Filter the `ShowList` by name. E.g. "Bre" will only match one show but "The" will match 3 of them
* Hint: Update the `Home` screen function component and add the input state there
* See the design inspiration:

![](./images/4.jpg)

---
* Exercise branch: [04-interacting](../../tree/04-interacting)
<details>
  <summary>Solution branch</summary>
  <a href="../../tree/05-theming">05-theming</a>
</details>

### 5. Theming
* Add `react-helmet` using `yarn add react-helmet` and `yarn add -D @types/react-helmet`
* In your `pages/App.tsx`, in order to be able to change the body css class dynamically add:
```js
<>
   <Helmet
      bodyAttributes={{
         class: "root", // Your css class that will be applied to body dynamically
      }}
   />
   // All your other code here
</>
```
* Create `ThemeContext` and `ThemeContextProvider` using `Context API`
* Create a `ThemeButton` component
* Clicking the `ThemeButton` will toggle between dark and light theme
* See the design inspiration:

![](./images/5.jpg)

---
* Exercise branch: [05-theming](../../tree/05-theming)
<details>
  <summary>Solution branch</summary>
  <a href="../../tree/06-fetching-data">06-fetching-data</a>
</details>

### 6. Fetching data
* First of all, we need to add the following API constant:
```js
const API = "https://training-tv-shows.fly.dev/";
```
* Use the fetched data instead of the local `shows.json` file
* Try to use hooks to implement your solution, and feel free to use ```AbortController``` to clean up your fetch calls.
* Related APIs: https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API, https://developer.mozilla.org/en-US/docs/Web/API/AbortController
---
* Exercise branch: [06-fetching-data](../../tree/06-fetching-data)
<details>
  <summary>Solution branch</summary>
  <a href="../../tree/07-devtools">07-devtools</a>
</details>

### 7. DevTools
* With React components, try expanding items manually and try to change the name of the TV Shows
* Change the theme using Redux DevTools
* Profiler: We’ll take a look at it in **Deep dive into React** training

