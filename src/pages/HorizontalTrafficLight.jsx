import React from 'react';
import TrafficLights from '../components/TrafficLights';
import StatsBar from '../components/StatsBar';

function HorizontalTrafficLight() {
  return (
    <div className="flex flex-col items-center gap-8">
      <h2 className="text-3xl font-bold">Горизонтальний світлофор</h2>
      <TrafficLights direction="horizontal" />
      <StatsBar direction="horizontal" />
    </div>
  );
}

export default HorizontalTrafficLight;