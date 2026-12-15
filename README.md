# Interactive HTML: details, dialog, popover and progress 🎛️

![Interactive HTML: details, dialog, popover and progress](cover.png)

> Accordions, pop-up menus, modals and progress bars that HTML can do itself, with almost no JavaScript.

📖 Read on the blog: [blog.zimin.dev/html-interactive-elements-details-dialog-popover](https://blog.zimin.dev/html-interactive-elements-details-dialog-popover/)

▶️ Live demo: [zimindev.github.io/blog-html-interactive-elements](https://zimindev.github.io/blog-html-interactive-elements/)

Hi, friends! Before installing one more library, check whether HTML can do it itself. Today it can do a lot.

## details: hide and show

```html
<details>
  <summary>What is in the box?</summary>
  <p>A phone, a cable and a short manual.</p>
</details>
```

It works from the keyboard and needs no scripts. Add the same `name` to several `<details>`, and only one will be open at a time.

## popover: a menu or a hint

A button with `popovertarget` opens an element with the `popover` attribute. It appears above everything, closes with Esc and by clicking outside. Not a line of JavaScript!

```html
<button type="button" popovertarget="menu">Open the menu</button>

<div id="menu" popover>
  <p>I am a popover. Press Esc or click outside.</p>
  <button type="button" popovertarget="menu" popovertargetaction="hide">Close</button>
</div>
```

## dialog: a modal window

A modal blocks the rest of the page, so use it when an answer is really needed.

```html
<button type="button" id="delete">Delete the file</button>

<dialog id="confirm" aria-labelledby="confirm-title">
  <h2 id="confirm-title">Delete the file?</h2>
  <form method="dialog">
    <button value="no" autofocus>Cancel</button>
    <button value="yes">Delete</button>
  </form>
</dialog>

<p>Answer: <output id="answer">none yet</output></p>
```

```javascript
const dialog = document.querySelector('#confirm');

document.querySelector('#delete').addEventListener('click', () => dialog.showModal());

dialog.addEventListener('close', () => {
  // empty when the window was closed with Esc
  document.querySelector('#answer').textContent = dialog.returnValue || 'closed with Esc';
  dialog.returnValue = '';
});
```

We focus the safe button first, so an accidental Enter deletes nothing.

## popover or dialog?

- A menu, a hint, a notification: **popover**.
- A confirmation, a form that must be finished: **dialog** with `showModal()`.

## progress and meter

```html
<p><label>Upload: <progress value="70" max="100">70%</progress></label></p>
<p><label>Disk: <meter value="0.9" low="0.5" high="0.8" optimum="0.2">90%</meter></label></p>
```

`<progress>` shows how much of a task is done. `<meter>` shows a value in a known range and can change colour when the value is bad.

Read more: [Popover API](https://developer.mozilla.org/en-US/docs/Web/API/Popover_API) and [dialog](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog) on MDN.

## Code examples

The demo is in `index.html` and `style.css`. All snippets from the article as separate files:

- [01-details-hide-and-show.html](examples/01-details-hide-and-show.html)
- [02-popover-a-menu-or-a-hint.html](examples/02-popover-a-menu-or-a-hint.html)
- [03-dialog-a-modal-window.html](examples/03-dialog-a-modal-window.html)
- [04-dialog-a-modal-window.js](examples/04-dialog-a-modal-window.js)
- [05-progress-and-meter.html](examples/05-progress-and-meter.html)

---

Author: [Sasha Zimin](https://zimin.dev) · Blog: [blog.zimin.dev](https://blog.zimin.dev)
