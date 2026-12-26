from engine.dynamics import VirtualProcess
import random
import time

class WaterPlant:
    def __init__(self):
        self.mode = "AUTO"
        self.running = True
        self.process = VirtualProcess()
        state = self.process.snapshot()
        self.raw_level = round(state["tank_a"] * 0.04, 2)
        self.feed_level = round(state["tank_b"] * 0.03, 2)
        self.clear_level = round(state["tank_c"] * 0.04, 2)
        self.flow = 2.48
        self.ph = 7.24
        self.turbidity = 18.6
        self.clear_turbidity = 0.18
        self.chlorine = 0.82
        self.pressure = 2.4
        self.efficiency = 93.6

    def update(self):
        if not self.running:
            return self.snapshot()

        self.process.running = self.running
        state = self.process.update()
        self.raw_level = round(state["tank_a"] * 0.04, 2)
        self.feed_level = round(state["tank_b"] * 0.03, 2)
        self.clear_level = round(state["tank_c"] * 0.04, 2)
        self.flow = self.vary(self.flow, 0.03, 2.2, 2.8)
        self.ph = self.vary(self.ph, 0.02, 7, 7.5)
        self.turbidity = self.vary(self.turbidity, 0.2, 15, 25)
        self.clear_turbidity = self.vary(
            self.clear_turbidity, 0.01, 0.1, 0.4
        )
        self.chlorine = self.vary(self.chlorine, 0.02, 0.6, 1)
        self.pressure = self.vary(self.pressure, 0.03, 2, 3)
        self.efficiency = self.vary(
            self.efficiency, 0.1, 90, 98
        )
        return self.snapshot()

    @staticmethod
    def vary(value, change, low, high):
        return round(max(low, min(
            high, value + random.uniform(-change, change)
        )), 2)

    def snapshot(self):
        return {
            **{k: v for k, v in self.__dict__.items() if k != "process"},
            "timestamp": time.time(),
            "source": "SIMULATION"
        }

plant = WaterPlant()
