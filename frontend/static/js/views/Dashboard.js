import AbstractView from "./AbstractView.js";

export default class extends AbstractView {
        constructor(params) {
                super(params);
                this.setTitle("Dashboard");
        }

        async getHtml() {
                return `
        <h1>Welcome back, DOM</h1>
        <p>
        	Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboriosam asperiores odio dicta quod dolore quam illum aliquid nihil! At reprehenderit a laboriosam eum consectetur delectus quae corporis accusantium quisquam autem.
        </p>
        <p>
        	<a href="/posts" data-link>View recent posts</a>.
        </p>
      `;
        }
}
