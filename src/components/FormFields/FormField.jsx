import React from "react";

const components = {};

export function registerComponent(name, Component) {
  components[name] = Component;
}

export default function FormField(props) {
  const { component: name, ...rest } = props;
  const C = components[name];
  return C ? <C {...rest} /> : null;
}
