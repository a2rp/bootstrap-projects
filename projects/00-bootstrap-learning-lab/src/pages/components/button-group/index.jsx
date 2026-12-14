import BootstrapTopicPage from "../../../components/bootstrapTopicPage/index.jsx";
import { bootstrapSections } from "../../../data/bootstrapSections.js";

const section = bootstrapSections.find((item) => item.slug === "components");
const topic = section.items.find((item) => item.slug === "button-group");

const Page = () => <BootstrapTopicPage section={section} topic={topic} />;

export default Page;
