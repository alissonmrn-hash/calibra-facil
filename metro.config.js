const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Workaround: VirtualViewExperimentalNativeComponent uses a Flow event type
// that the current codegen parser cannot handle. Since this is an experimental
// private component not used by this app, we stub it out.
const originalResolveRequest = config.resolver.resolveRequest;
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (
    typeof moduleName === 'string' &&
    (moduleName.includes('VirtualViewExperimentalNativeComponent') ||
      moduleName.includes('VirtualViewNativeComponent'))
  ) {
    return { type: 'empty' };
  }
  if (originalResolveRequest) {
    return originalResolveRequest(context, moduleName, platform);
  }
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
