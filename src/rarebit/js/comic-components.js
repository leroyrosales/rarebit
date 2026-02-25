// Web components for comic header, footer, and author notes (replaces writeHeader, writeFooter, writeAuthorNotes injection).

class ComicHeader extends HTMLElement {
  connectedCallback() {
    if (this.innerHTML.trim()) return;
    this.innerHTML = `
      <header style="text-align: center;">
        <a href="index.html"><img src="img/logo.png" alt="" /></a>
        <div id="nav">
          <a href="index.html">HOME</a> |
          <a href="archive.html">ARCHIVE</a> |
          <a href="about.html">ABOUT</a> |
          <a href="characters.html">CHARACTERS</a>
        </div>
      </header>
    `;
  }
}

class ComicFooter extends HTMLElement {
  connectedCallback() {
    if (this.innerHTML.trim()) return;
    this.innerHTML = `
      <footer style="text-align: center;">
        <p>Here's a footer where you can put copyright information and stuff.</p>
        <p>There's also a link back to Rarebit. It's ultimately your choice whether to delete it or not but it'd be cool of you to keep it there and spread the word...</p>
        <p><strong>Powered by</strong></p>
        <a href="https://rarebit.neocities.org"><img src="img/rarebitlogo_small.png" height="30" alt="Rarebit" /></a>
      </footer>
    `;
  }
}

class ComicAuthorNotes extends HTMLElement {
  constructor() {
    super();
    this._content = `The author, <strong>Hilda Terry</strong>, became the first woman allowed to join the National Cartoonists Society, upon which she lobbied for other women cartoonists to join, such as <strong>Mopsy</strong> author <strong>Gladys Parker.</strong></p>
    
    <p>She also held a firm belief that she was a reincarnation of <strong>Dorcas Good</strong>, a child imprisoned after being accused of practicing witchcraft in the 1692 Salem witch trials.</p>
    
    <p>Say what you will, but the lady's got range!`;
  }

  get content() {
    return this._content;
  }

  set content(html) {
    this._content = html ?? "";
    const slot = this.querySelector(".comic-author-notes-content");
    if (slot) slot.innerHTML = this._content;
  }

  connectedCallback() {
    // If author content structure already exists in HTML, keep it and just apply stored content
    if (this.querySelector(".comic-author-notes-content")) {
      if (this._content) this.content = this._content;
      return;
    }
    // Otherwise render the default structure
    this.innerHTML = `
      <section id="authorNotes" aria-labelledby="author-notes-heading">
        <h2 id="author-notes-heading">Author Notes</h2>
        <div class="comic-author-notes-content">${this._content}</div>
      </section>
    `;
  }
}


customElements.define("comic-header", ComicHeader);
customElements.define("comic-footer", ComicFooter);
customElements.define("comic-author-notes", ComicAuthorNotes);
