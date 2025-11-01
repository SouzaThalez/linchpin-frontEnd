
type SimulatorStatus = 'ok' | 'alert';

export interface simulatorCategory {
  id: string;
  name: string;
  short: string;
  desc: string;
  color: string;
}

export interface Simulator{
  id: number;
  classId: string;
  name: string;
  code: string;
  quantity: number;
  shortDescription: string;
  status: SimulatorStatus;
  image?: string;
}