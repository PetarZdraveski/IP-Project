import { Component, OnInit, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { FitnessService, FitnessEntry } from './fitness.service';

@Component({
  selector: 'app-stats',
  templateUrl: './stats.component.html',
  styleUrls: ['./index.css']
})
export class StatsComponent implements OnInit, AfterViewInit {
  @ViewChild('weightCanvas') weightCanvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('stepsCanvas') stepsCanvas!: ElementRef<HTMLCanvasElement>;

  entries: FitnessEntry[] = [];
  trendMessage = '';

  constructor(private service: FitnessService) {}

  formatDuration(minutes: number | null): string {
    if (minutes === null || minutes === 0) {
      return '-';
    }
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0 && mins > 0) {
      return `${hours}h ${mins}m`;
    } else if (hours > 0) {
      return `${hours}h`;
    } else {
      return `${mins}m`;
    }
  }

  ngOnInit() {
    this.loadData();
  }

  ngAfterViewInit() {
    setTimeout(() => {
      if (this.entries.length > 0) {
        this.drawCharts();
      }
    }, 100);
  }

  loadData() {
    this.service.getEntries().subscribe({
      next: (data) => {
        this.entries = [...data].sort((a: FitnessEntry, b: FitnessEntry) => 
          new Date(a.date).getTime() - new Date(b.date).getTime()
        );
        setTimeout(() => {
          this.drawCharts();
        }, 150);
        this.calculateTrend();
      },
      error: (err) => {
        console.error('Error loading entries:', err);
      }
    });
  }

  drawCharts() {
    if (this.entries.length === 0) {
      return;
    }
    if (!this.weightCanvas || !this.stepsCanvas) {
      return;
    }
    this.drawWeightChart();
    this.drawStepsChart();
  }

  drawWeightChart() {
    const canvas = this.weightCanvas?.nativeElement;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const padding = 40;

    ctx.clearRect(0, 0, width, height);

    const weightEntries = this.entries.filter(e => e.weight != null);
    if (weightEntries.length === 0) {
      ctx.fillStyle = '#666';
      ctx.font = '16px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('No weight data available', width / 2, height / 2);
      return;
    }

    const weights = weightEntries.map(e => e.weight as number);
    const minWeight = Math.min(...weights);
    const maxWeight = Math.max(...weights);
    const weightRange = maxWeight - minWeight || 1;
    const chartHeight = height - 2 * padding;
    const chartWidth = width - 2 * padding;

    // Draw axes
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.stroke();

    // Draw weight line
    ctx.strokeStyle = '#007bff';
    ctx.lineWidth = 3;
    ctx.beginPath();

    weightEntries.forEach((entry, index) => {
      const x = padding + (index / (weightEntries.length - 1 || 1)) * chartWidth;
      const y = height - padding - (((entry.weight as number) - minWeight) / weightRange) * chartHeight;
      
      if (index === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });

    ctx.stroke();

    // Draw points
    ctx.fillStyle = '#007bff';
    weightEntries.forEach((entry, index) => {
      const x = padding + (index / (weightEntries.length - 1 || 1)) * chartWidth;
      const y = height - padding - (((entry.weight as number) - minWeight) / weightRange) * chartHeight;
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, 2 * Math.PI);
      ctx.fill();
    });

    // Draw labels
    ctx.fillStyle = '#333';
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    
    const ySteps = 5;
    for (let i = 0; i <= ySteps; i++) {
      const weight = minWeight + (maxWeight - minWeight) * (i / ySteps);
      const y = height - padding - (i / ySteps) * chartHeight;
      ctx.fillText(weight.toFixed(1) + ' kg', padding - 10, y + 4);
    }

    // Title
    ctx.font = 'bold 16px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Weight Over Time', width / 2, 25);
  }

  drawStepsChart() {
    const canvas = this.stepsCanvas?.nativeElement;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const padding = 40;
    const barWidth = 30;

    ctx.clearRect(0, 0, width, height);

    const stepsEntries = this.entries.filter(e => e.steps != null);
    if (stepsEntries.length === 0) {
      ctx.fillStyle = '#666';
      ctx.font = '16px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('No steps data available', width / 2, height / 2);
      return;
    }

    const steps = stepsEntries.map(e => e.steps as number);
    const maxSteps = Math.max(...steps);
    const chartHeight = height - 2 * padding;
    const chartWidth = width - 2 * padding;
    const spacing = chartWidth / stepsEntries.length;

    // Draw axes
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.stroke();

    // Draw bars
    stepsEntries.forEach((entry, index) => {
      const barHeight = ((entry.steps as number) / maxSteps) * chartHeight;
      const x = padding + index * spacing + spacing / 2 - barWidth / 2;
      const y = height - padding - barHeight;

      ctx.fillStyle = '#28a745';
      ctx.fillRect(x, y, barWidth, barHeight);

      // Draw value on bar
      ctx.fillStyle = '#333';
      ctx.font = '10px Arial';
      ctx.textAlign = 'center';
      ctx.fillText((entry.steps as number).toString(), x + barWidth / 2, y - 5);

      // Draw date label
      const date = new Date(entry.date);
      const dateStr = (date.getMonth() + 1) + '/' + date.getDate();
      ctx.fillText(dateStr, x + barWidth / 2, height - padding + 15);
    });

    // Y-axis labels
    ctx.fillStyle = '#333';
    ctx.font = '12px Arial';
    ctx.textAlign = 'right';
    const ySteps = 5;
    for (let i = 0; i <= ySteps; i++) {
      const steps = maxSteps * (i / ySteps);
      const y = height - padding - (i / ySteps) * chartHeight;
      ctx.fillText(Math.round(steps).toString(), padding - 10, y + 4);
    }

    // Title
    ctx.font = 'bold 16px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Daily Steps', width / 2, 25);
  }

  calculateTrend() {
    if (this.entries.length < 7) {
      this.trendMessage = 'Add more data to see trends (need at least 7 days)';
      return;
    }

    const stepsEntries = this.entries.filter(e => e.steps != null);
    if (stepsEntries.length < 7) {
      this.trendMessage = 'Add more steps data to see trends';
      return;
    }

    const sortedSteps = [...stepsEntries].sort((a: FitnessEntry, b: FitnessEntry) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );
    
    const last7Days = sortedSteps.slice(-7);
    const previous7Days = sortedSteps.slice(-14, -7);

    if (previous7Days.length === 0) {
      this.trendMessage = 'Keep tracking to see weekly trends!';
      return;
    }

    const lastWeekAvg = last7Days.reduce((sum, e) => sum + (e.steps as number), 0) / last7Days.length;
    const prevWeekAvg = previous7Days.reduce((sum, e) => sum + (e.steps as number), 0) / previous7Days.length;

    const difference = lastWeekAvg - prevWeekAvg;
    const percentChange = ((difference / prevWeekAvg) * 100).toFixed(1);

    if (difference > 0) {
      this.trendMessage = `Great! You walked ${percentChange}% more this week (${Math.round(difference)} more steps/day on average)`;
    } else if (difference < 0) {
      this.trendMessage = `You walked ${Math.abs(Number(percentChange))}% less this week (${Math.round(Math.abs(difference))} fewer steps/day on average)`;
    } else {
      this.trendMessage = 'Your walking activity is consistent!';
    }
  }
}