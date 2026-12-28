import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';

window.KLSNativeExport = {
  async shareDiagnostics(fileName, jsonText) {
    await Filesystem.writeFile({
      path: fileName,
      data: jsonText,
      directory: Directory.Cache,
      encoding: Encoding.UTF8
    });
    const file = await Filesystem.getUri({
      path: fileName,
      directory: Directory.Cache
    });
    return Share.share({
      title: 'Журнал диагностики KING LICH STUDIO',
      text: 'Файл журнала диагностики',
      url: file.uri,
      dialogTitle: 'Экспорт журнала диагностики'
    });
  }
};
