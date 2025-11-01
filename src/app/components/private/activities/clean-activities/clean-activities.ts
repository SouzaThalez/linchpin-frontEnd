import { Component } from '@angular/core';
import { SimulatorData } from '../../../../data/simulatorData';
import { Simulator } from '../../../../models/simulatorModel';

@Component({
  selector: 'app-clean-activities',
  standalone: false,
  templateUrl: './clean-activities.html',
  styleUrl: './clean-activities.scss',
})
export class CleanActivities {

  simulatorCategory = SimulatorData.category;

  simulators: Simulator[] = SimulatorData.info.map((item, idx) => ({
    id: item.id ?? idx,
    classId: item.classId,
    name: item.name,
    code: item.code,
    quantity: item.quantity,
    shortDescription: item.shortDescription,
    status: item.status === 'alert' ? 'alert' : 'ok', // garante o literal
  }));

  activeClassId = 'low';

  filteredSimulators: Simulator[] = [];
  selectedSimulator: Simulator | null = null;
  selectedSimulatorId: number | null = null;

  form = {
    date: '',
    user: '',
    notes: '',
  };

  constructor() {
  
  }

  ngOnInit() {
    this.applyFilter();
  }

  onClassChange(classId: string) {
    this.activeClassId = classId;
    this.applyFilter();
    this.clearSelected();
  }

  setActiveClass(classId: string) {
    this.activeClassId = classId;
    this.applyFilter();
    this.clearSelected();
  }

  applyFilter() {
    this.filteredSimulators = this.simulators.filter(
      (s) => s.classId === this.activeClassId
    );
  }

  getClassName(id: string): string {
    return this.simulatorCategory.find((c) => c.id === id)?.name ?? '';
  }

  getClassDesc(id: string): string {
    return this.simulatorCategory.find((c) => c.id === id)?.desc ?? '';
  }

  getCountByClass(id: string): number {
    return this.simulators.filter((s) => s.classId === id).length;
  }

  selectSimulator(sim: Simulator) {
    this.selectedSimulatorId = sim.id;
    this.selectedSimulator = sim;
  }

  clearSelected() {
    this.selectedSimulatorId = null;
    this.selectedSimulator = null;
  }

}
