import Dashboard from "./views/Dashboard.js";
import Posts from "./views/Posts.js";
import PostView from "./views/PostView.js";
import Settings from "./views/Settings.js";
import E4o4 from "./views/404.js";

const pathToRegex = (path) =>
        new RegExp(`^${path.replace(/\//g, "\\/").replace(/:\w+/g, "(.+)")}$`);

const getParams = (match) => {
        const values = match.result.slice(1);
        const keys = Array.from(match.route.path.matchAll(/:(\w+)/g)).map(
                (result) => result[1]
        );

        return Object.fromEntries(
                keys.map(function (key, index) {
                        return [key, values[index]];
                })
        );
};

const navigateTo = (url) => {
        history.pushState(null, null, url);
        router();
};

const router = async () => {
        const routes = [
                { path: "/", view: Dashboard },
                { path: "/posts", view: Posts },
                { path: "/posts/:id", view: PostView },
                { path: "/settings", view: Settings },
                { path: "/404", view: E4o4 },
        ];

        // Test each route for potential match
        const potentialMatches = routes.map(function (route) {
                return {
                        route: route,
                        result: location.pathname.match(pathToRegex(route.path)),
                };
        });

        let match = potentialMatches.find(
                (potentialMatch) => potentialMatch.result !== null
        );

        if (!match) {
                match = {
                        route: routes[0],
                        result: [location.pathname],
                };
        }
        const view = new match.route.view(getParams(match));

        document.querySelector("#app").innerHTML = await view.getHtml();
};

window.addEventListener("popstate", router);

document.addEventListener("DOMContentLoaded", function () {
        document.body.addEventListener("click", function (event) {
                if (event.target.matches("[data-link]")) {
                        event.preventDefault();
                        navigateTo(event.target.href);
                }
        });
        router();
});