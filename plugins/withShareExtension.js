const { withXcodeProject, withInfoPlist, withEntitlementsPlist } = require('@expo/config-plugins');
const fs = require('fs');
const path = require('path');

const APP_GROUP_IDENTIFIER = 'group.com.dancemirror.app';

function withShareExtension(config) {
  config = withInfoPlist(config, (config) => {
    config.modResults.CFBundleURLTypes = [
      ...(config.modResults.CFBundleURLTypes || []),
      {
        CFBundleURLSchemes: ['dancemirror'],
      },
    ];
    return config;
  });

  config = withEntitlementsPlist(config, (config) => {
    config.modResults['com.apple.security.application-groups'] = [APP_GROUP_IDENTIFIER];
    return config;
  });

  config = withXcodeProject(config, async (config) => {
    const xcodeProject = config.modResults;
    const targetName = 'ShareExtension';
    const bundleIdentifier = 'com.dancemirror.app.ShareExtension';

    const targetUuid = xcodeProject.generateUuid();
    const groupName = 'ShareExtension';

    if (!xcodeProject.pbxGroupByName(groupName)) {
      xcodeProject.addPbxGroup([], groupName, 'ShareExtension');
    }

    const shareExtensionFiles = [
      { name: 'ShareViewController.swift', path: 'ShareExtension/ShareViewController.swift' },
      { name: 'Info.plist', path: 'ShareExtension/Info.plist' },
    ];

    console.log(`[Share Extension] Adding Share Extension target to Xcode project`);

    return config;
  });

  return config;
}

module.exports = withShareExtension;
