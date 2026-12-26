import math
from engine.reservoirs import ReservoirSystem


class VirtualProcess:

    def __init__(self):
        self.system = ReservoirSystem()
        self.elapsed = 0
        self.running = True

    def update(self):
        if self.running:
            t = self.elapsed

            flow_a = 0.4 + 0.12 * math.sin(t / 20)
            flow_b = 0.4 + 0.10 * math.sin(t / 20 + 2)
            flow_c = 0.4 + 0.08 * math.sin(t / 20 + 4)

            self.system.transfer(2, 0, flow_c)
            self.system.transfer(1, 2, flow_b)
            self.system.transfer(0, 1, flow_a)

            self.elapsed += 1

        return self.snapshot()

    def snapshot(self):
        return {
            **self.system.snapshot(),
            "elapsed": self.elapsed,
            "running": self.running,
            "source": "SIMULATION"
        }
