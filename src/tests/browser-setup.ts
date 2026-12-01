import { setProjectAnnotations } from "@storybook/react-vite";
import { beforeAll } from "vite-plus/test";
import preview from "../../.storybook/preview";

const annotations = setProjectAnnotations(preview);

beforeAll(annotations.beforeAll);
