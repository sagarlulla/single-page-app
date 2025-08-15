import AbstractView from "./AbstractView.js";

export default class extends AbstractView {
        constructor(params) {
                super(params);
                this.setTitle("404");
        }

        async getHtml() {
                return `
        <h1>Error 404!</h1>
        <p>
        	Uh huh, you are misguided my friend!
        </p>
      `;
        }
}
