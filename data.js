var APP_DATA = {
  "scenes": [
    {
      "id": "0-hall",
      "name": "Hall",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -0.7441649195886253,
        "pitch": 0.003725536855338163,
        "fov": 1.3689172777207057
      },
      "linkHotspots": [
        {
          "yaw": -1.2988691483258812,
          "pitch": 0.016058849921032348,
          "rotation": 0,
          "target": "1-cuisine"
        },
        {
          "yaw": -0.16047761266731975,
          "pitch": -0.029754495352584343,
          "rotation": 0,
          "target": "2-sjour"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-cuisine",
      "name": "Cuisine",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -3.0897638466386645,
        "pitch": 0.14651061798955922,
        "fov": 1.3689172777207057
      },
      "linkHotspots": [
        {
          "yaw": -2.9296693966811276,
          "pitch": 0.13913472666993343,
          "rotation": 0,
          "target": "1-cuisine"
        },
        {
          "yaw": 0.10337719415658952,
          "pitch": 0.08008631692786317,
          "rotation": 0,
          "target": "0-hall"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-sjour",
      "name": "Séjour",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.40485053851842423,
        "pitch": 0.4838199991758998,
        "fov": 1.3689172777207057
      },
      "linkHotspots": [
        {
          "yaw": -0.9453092874618303,
          "pitch": 0.09891822787157523,
          "rotation": 0,
          "target": "3-chambre"
        },
        {
          "yaw": -3.0914759465788766,
          "pitch": 0.14014930811770654,
          "rotation": 0,
          "target": "0-hall"
        },
        {
          "yaw": -2.478987978619191,
          "pitch": 0.1040688079075327,
          "rotation": 0,
          "target": "1-cuisine"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-chambre",
      "name": "Chambre",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -0.05434078264273623,
        "pitch": 0.6867858679362602,
        "fov": 1.3689172777207057
      },
      "linkHotspots": [
        {
          "yaw": -2.333339237899221,
          "pitch": 0.26442126588733394,
          "rotation": 0,
          "target": "2-sjour"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
