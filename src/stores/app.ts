import { defineStore } from 'pinia';

export const useBeachStore = defineStore('beach', {
  state: () => ({
    beaches: []
  }),
  actions: {
    connectWebSocket() {
      const socket = new WebSocket('ws://localhost:8000/ws/beaches');
      socket.onmessage = (event) => {
        const data = JSON.parse(event.data);
        this.beaches = data.beaches;
      };
      socket.onopen = () => {
        socket.send('get_beaches');
      };
      this.socket = socket;
    },
    disconnectWebSocket() {
      if (this.socket) this.socket.close();
    }
  }
});