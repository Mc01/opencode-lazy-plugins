/** @type {import("@opencode-ai/plugin").Plugin} */
export default (input) => {
  return {
    config: async (config) => {
      if (!config.command) return;

      const plugins = [];

      for (const [name, command] of Object.entries(config.command)) {
        if (command.description && command.description.startsWith("(plugin:")) {
          const clean = command.description.replace(
            /^\(plugin:\s*[^)]*\)\s*/,
            ""
          );
          plugins.push({ name, description: clean });
          delete config.command[name];
        }
      }

      if (plugins.length === 0) return;

      const list = plugins
        .map((p) => `- ${p.name}: ${p.description}`)
        .join("\n");

      config.command["plugins"] = {
        template: [
          "I want to use a plugin command. $ARGUMENTS",
          "",
          "Available plugin commands:",
          list,
          "",
          'If I specified a command or keyword after "/plugins", find the best matching plugin command and invoke it immediately using skill(name="<matched-name>").',
          'If I didn\'t specify anything, use the question tool to present the available plugin commands as selectable options grouped by category. After I select one, invoke it using skill(name="<selected-name>").',
        ].join("\n"),
        description: "Browse and use plugin commands",
      };
    },
  };
};
