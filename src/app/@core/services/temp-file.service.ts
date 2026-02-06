import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TempFileService {

  // async createTemporaryFile(fileName: string, content: string): Promise<string> {
  //   const tempDir = await fs.mkdtemp('temp-');
  //   const filePath = `${tempDir}/${fileName}`;
  //   const file = await fs.open(filePath, 'w');
  //   await file.write(content);
  //   await file.close();
  //   return filePath;
  // }

  // async deleteTemporaryFile(filePath: string): Promise<void> {
  //   await fs.unlink(filePath);
  // }

  // downloadTemporaryFile(filePath: string, fileName: string): void {
  //   this.http.get(filePath, { responseType: 'blob' }).subscribe((blob) => {
  //     const url = window.URL.createObjectURL(blob);
  //     const a = document.createElement('a');
  //     a.href = url;
  //     a.download = fileName;
  //     document.body.appendChild(a);
  //     a.click();
  //     document.body.removeChild(a);
  //     window.URL.revokeObjectURL(url);
  //   });
  // }

}
