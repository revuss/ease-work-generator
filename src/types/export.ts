import type { VideoFormat } from '../video/config';

export type ExportStatus =
  | 'preparing'
  | 'rendering'
  | 'complete'
  | 'cancelled'
  | 'failed';
export type ExportJob = {
  id: string;
  status: ExportStatus;
  progress: number;
  message: string;
  title: string;
  accent: string;
  format: VideoFormat;
  createdAt: string;
  fileName: string;
};
export function isExportBusy(job: ExportJob | null) {
  return job?.status === 'preparing' || job?.status === 'rendering';
}
