# Intro to React

### 1. Hello world

* Checkout to `01-hello-world`
* Run `yarn` and `yarn dev`
* The website will be running in http://127.0.0.1:5174/
* You only need to modify `src/pages/App.jsx`
* Generate the following syntax using `React.createElement` to render a “Hello world” text:

```html
 <div>
    <h1>Hello world!</h1>
 </div>
```
---
* Exercise branch: [01-hello-world](../../tree/01-hello-world)
<details>
  <summary>Solution branch</summary>
  <a href="../../tree/02-to-jsx">02-to-jsx</a>
</details>

### 2. To JSX

* Refactor your “Hello world” to use JSX, className and CSS
* Create a CSS file in `src/styles/index.css`
* import `index.css` to `App.jsx`
    ```js
    import "../styles/index.css";
    ```
* Let’s change the text to be “TV Shows”
* See the design inspiration:

![](./images/1.jpg)

---
* Exercise branch: [02-to-jsx](../../tree/02-to-jsx)
<details>
  <summary>Solution branch</summary>
  <a href="../../tree/03-tv-shows-list">03-tv-shows-list</a>
</details>


### 3. TV Shows list

* Add the `show.json` file inside the `src/assets/` folder
* Create a `components` folder inside `src/`
* Create a `ShowsList` component and a `ShowItem` component
* Sort the list by name
* Rating logic: 5 stars (>=8.5), 4 stars (>=7 &&< <8.5), 3 stars (>=6 &&<7), 2 stars (>=4 && <6), 1 star(>=1 && <4)
* See the design inspiration:

![](./images/2.jpg)

---
* Exercise branch: [03-tv-shows-list](../../tree/03-tv-shows-list)
<details>
  <summary>Solution branch</summary>
  <a href="../../tree/04-add-state">04-add-state</a>
</details>

### 4. Add state

* Convert the `ShowItem` into a class component and add the state `isExpanded`
* Show the first 8 words of the TV Show overview and a "+" button if `isExpaned = false`
* Show the entire TV Show overview and a "-" button if `isExpaned = true`
* See the design inspiration:

![](./images/3.jpg)

---
* Exercise branch: [04-add-state](../../tree/04-add-state)
<details>
  <summary>Solution branch</summary>
  <a href="../../tree/05-interacting">05-interacting</a>
</details>


### 5. Interacting
* Make the "+/-" button clickable to expand or collapse a `ShowItem`
* Add an `input` to your app
* Filter the `ShowList` by name. E.g. "Bre" will only match one show but "The" will match 3 of them
* Hint: Convert the `Home` screen into a class component and add the input state there
* See the design inspiration:

![](./images/4.jpg)

---
* Exercise branch: [05-interacting](../../tree/05-interacting)
<details>
  <summary>Solution branch</summary>
  <a href="../../tree/06-theming">06-theming</a>
</details>

### 6. Theming
* Add `yarn react-helmet`
* In your `pages/App.jsx`, in order to be able to change the body css class dynamically add:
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
* Add `redux` and `react-redux`
* Create a `store.js` in `src/redux/store.js`
* Create a `ThemeButton` component
* Clicking the `ThemeButton` will toggle between dark and light theme
* See the design inspiration:

![](./images/5.jpg)

---
* Exercise branch: [06-theming](../../tree/06-theming)
<details>
  <summary>Solution branch</summary>
  <a href="../../tree/07-fetching-data">07-fetching-data</a>
</details>

### 7. Fetching data
* Fetch data from the server we created in *Intro into modern JavaScript*
* First of all, we need to add the following (for CORS) into our server (`06.complete.js`):
```js
res.header("Access-Control-Allow-Origin", "http://127.0.0.1:5174/")
   .header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept")
```
* Use the fetched data instead of the local `shows.json` file
* Try to use 3 lifecycle methods (no Redux) even if you think there is a better way
* Hint: feel free to set a timeout as the response is going to be really fast otherwise
---
* Exercise branch: [07-fetching-data](../../tree/07-fetching-data)
<details>
  <summary>Solution branch</summary>
  <a href="../../tree/08-devtools">08-devtools</a>
</details>

### 8. DevTools
* With React components, try expanding items manually and try to change the name of the TV Shows
* Change the theme using Redux DevTools
* Profiler: We’ll take a look at it in **Deep dive into React** training

