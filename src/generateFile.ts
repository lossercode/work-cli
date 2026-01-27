import fs from 'fs';

export const generateServiceFile = (fileName: string, path?: string) => {
    if(!path){
      path = process.cwd();
    }
    const content = serviceFileTemplate(fileName);
    fs.writeFileSync(`${path}/${fileName}.service.ts`, content);
}

export const generateViewFile = (fileName: string, path?: string) => {
    if(!path){
      path = process.cwd();
    }
    const content = viewFileTemplate(fileName);
    fs.writeFileSync(`${path}/${fileName}.tsx`, content);
}

export const generateCssFile = (fileName: string, path?: string) => {
    if(!path){
      path = process.cwd();
    }
    const content = cssFileTemplate(fileName);
    fs.writeFileSync(`${path}/${fileName}.style.ts`, content);
}

export const generateAllFiles = (folderName: string) => {
  // 创建目录，然后分别写入文件
  fs.mkdirSync(`${folderName}`);
  const path = `${process.cwd()}/${folderName}`;
  generateServiceFile(folderName, path);
  generateViewFile(folderName, path);
  generateCssFile(folderName, path);
}

const serviceFileTemplate = (name: string) => {
    return `import { getService, Service, Injectable } from '@mcfe/rsjs-core';
import { LoggerService, PageStatus } from '@mcfe/bd-seed-framework';

const Log = getService(LoggerService);

@Injectable()
export class ${name} extends Service {
    pageStatus = PageStatus.CONTENT;

    init(){
    
    };

    reset(){
    
    };
}`;
}

const viewFileTemplate = (name: string) => {
    return `import React, { useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity
} from '@mrn/react-native';
import { useService, view, Transient } from '@mcfe/rsjs-core';
import {
  usePageEvent,
  usePageStatus,
  PageStatus,
  usePageStatusConfig
} from '@mcfe/bd-seed-framework';
import styles from './${name}.style';

export default view(() => {
  const service = useService(${name}Service, { scope: Transient });
  const setPageStatus = usePageStatus();
  const setPageStatusConfig = usePageStatusConfig();

  usePageEvent('onPageLoad', () => {
    // 配置错误状态页面的刷新按钮
    setPageStatusConfig({
      [PageStatus.ERROR]: {
        onPressRefreshButton: () => {
          
        }
      }
    });
  });

  // 监听页面状态变化
  useEffect(() => {
    setPageStatus(service.pageStatus);
  }, [service.pageStatus, setPageStatus]);

  return (
    <View style={styles.container}>
      
    </View>
  );
});
`;
}

const cssFileTemplate = (name: string) => {
    return `import { StyleSheet } from '@mrn/react-native';
export default StyleSheet.create({
  container: {
    flex: 1
  }
});
`;
}
