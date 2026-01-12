import { Injectable } from '@nestjs/common';
import { promises as fs } from 'fs';
import { join } from 'path';

@Injectable()
export class FilesystemService {
  async save(id: string, payload: string) {
    const dir = join(process.cwd(), 'data');
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(join(dir, `${id}.txt`), payload);
  }
}
