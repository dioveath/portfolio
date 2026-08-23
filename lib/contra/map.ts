import { XMLParser } from 'fast-xml-parser';

interface TileSet {
  firstGid: number;
  name: string;
  tileWidth: number;
  tileHeight: number;
  tiles?: {
    [key: number]: {
      image: HTMLImageElement;
      width: number;
      height: number;
    };
  };
  image?: HTMLImageElement;
  imageWidth?: number;
  imageHeight?: number;
  columns?: number;
  isDecorative?: boolean;
}

interface Layer {
  id: number;
  name: string;
  width: number;
  height: number;
  data: number[][];
}

interface TmxTilesetReference {
  source: string;
  firstgid: string | number;
}

interface TmxLayer {
  id: string | number;
  name: string;
  width: string | number;
  height: string | number;
  data: { '#text': string };
}

export class GameMap {
  private layers: Layer[] = [];
  private tilesets: TileSet[] = [];
  public isLoaded: boolean = false;
  private loadingProgress: number = 0;
  private totalResources: number = 0;
  private loadedResources: number = 0;

  public tileWidth: number = 0;
  public tileHeight: number = 0;
  public width: number = 0;
  public height: number = 0;

  private async loadTilesetFromTSX(source: string, firstGid: number): Promise<TileSet> {
    const response = await fetch(`/assets/games/platformer/map/${source}`);
    const tsxContent = await response.text();
    const parser = new XMLParser({
      ignoreAttributes: false,
      attributeNamePrefix: '',
    });
    const result = parser.parse(tsxContent);
    const tilesetData = result.tileset;

    const tileset: TileSet = {
      firstGid,
      name: tilesetData.name,
      tileWidth: parseInt(tilesetData.tilewidth, 10),
      tileHeight: parseInt(tilesetData.tileheight, 10),
      isDecorative: tilesetData.columns === '0' || !tilesetData.columns,
    };

    // Handle single image tileset
    if (tilesetData.image) {
      const image = new Image();
      const imagePath = tilesetData.image.source.split('\\').pop();
      image.src = `/assets/games/platformer/map/${imagePath}`;
      await new Promise((resolve) => {
        image.onload = resolve;
      });

      tileset.image = image;
      tileset.imageWidth = parseInt(tilesetData.image.width, 10);
      tileset.imageHeight = parseInt(tilesetData.image.height, 10);

      // For platform tileset, ensure columns is correctly set
      if (!tileset.isDecorative) {
        tileset.columns = Math.floor(tileset.imageWidth / tileset.tileWidth);
      }
    }
    // Handle collection of images
    else if (tilesetData.tile) {
      tileset.tiles = {};
      const tiles = Array.isArray(tilesetData.tile) ? tilesetData.tile : [tilesetData.tile];
      for (const tile of tiles) {
        const image = new Image();
        const imagePath = tile.image.source.split('\\').pop();
        image.src = `/assets/games/platformer/map/${imagePath}`;
        await new Promise((resolve) => {
          image.onload = resolve;
        });
        tileset.tiles[parseInt(tile.id, 10)] = {
          image,
          width: parseInt(tile.image.width, 10),
          height: parseInt(tile.image.height, 10),
        };
      }
    }

    return tileset;
  }

  async loadMap(mapPath: string) {
    try {
      this.loadingProgress = 0;
      const response = await fetch(mapPath);
      const mapData = await response.text();
      const parser = new XMLParser({
        ignoreAttributes: false,
        attributeNamePrefix: '',
      });
      const result = parser.parse(mapData);
      const mapInfo = result.map;

      // Set map dimensions from TMX file
      this.width = parseInt(mapInfo.width, 10);
      this.height = parseInt(mapInfo.height, 10);
      this.tileWidth = parseInt(mapInfo.tilewidth, 10);
      this.tileHeight = parseInt(mapInfo.tileheight, 10);

      const tilesetReferences: TmxTilesetReference[] = Array.isArray(mapInfo.tileset)
        ? mapInfo.tileset
        : [mapInfo.tileset];
      this.totalResources = tilesetReferences.length;
      this.loadedResources = 0;

      const tilesetPromises = tilesetReferences.map(async (tileset) => {
        const source = tileset.source.split('\\').pop();
        if (!source) throw new Error('TMX tileset source is missing');

        const loadedTileset = await this.loadTilesetFromTSX(source, Number(tileset.firstgid));
        this.loadedResources++;
        this.loadingProgress = this.loadedResources / this.totalResources;
        return loadedTileset;
      });
      this.tilesets = await Promise.all(tilesetPromises);

      const layers: TmxLayer[] = Array.isArray(mapInfo.layer) ? mapInfo.layer : [mapInfo.layer];
      this.layers = layers.map((layer) => {
        const width = Number(layer.width);
        const height = Number(layer.height);
        const data = layer.data['#text'].trim().split(',').map(Number);
        const layerData: number[][] = [];

        for (let y = 0; y < height; y++) {
          layerData[y] = [];
          for (let x = 0; x < width; x++) {
            layerData[y][x] = data[y * width + x];
          }
        }

        return {
          id: Number(layer.id),
          name: layer.name,
          width,
          height,
          data: layerData,
        };
      });

      this.isLoaded = true;
      this.loadingProgress = 1;
    } catch (error) {
      console.error('Error loading map:', error);
      throw error;
    }
  }

  draw(context: CanvasRenderingContext2D, scale: number = 1): void {
    if (!this.isLoaded) return;

    // Calculate map dimensions
    const mapWidth = this.width * this.tileWidth * scale;
    const mapHeight = this.height * this.tileHeight * scale;

    // Calculate centering offsets
    const offsetX = (context.canvas.width - mapWidth) / 2;
    const offsetY = (context.canvas.height - mapHeight) / 2;

    // Save current context state
    context.save();

    // Apply centering transform
    context.translate(offsetX, offsetY);

    // Draw all layers in order
    this.layers.forEach((layer) => {
      for (let y = 0; y < layer.height; y++) {
        for (let x = 0; x < layer.width; x++) {
          const tileId = layer.data[y][x];
          if (tileId === 0) continue; // Skip empty tiles

          // Find the tileset that contains this tile
          const tileset = this.findTilesetForGid(tileId);
          if (!tileset) continue;

          const localId = tileId - tileset.firstGid;
          const destX = x * this.tileWidth * scale;
          const destY = y * this.tileHeight * scale;

          try {
            // Handle oak_woods.tsx tileset (collection of images)
            if (tileset.isDecorative && tileset.tiles?.[localId]) {
              const tile = tileset.tiles[localId];

              const scaledWidth = tile.width * scale;
              const scaledHeight = tile.height * scale;

              const bottomY = destY + this.tileHeight * scale - scaledHeight;

              context.drawImage(
                tile.image,
                0,
                0,
                tile.width,
                tile.height,
                Math.round(destX),
                Math.round(bottomY),
                scaledWidth,
                scaledHeight,
              );
            }
            // Handle platform tileset (oak_woods_platform_tileset.tsx)
            else if (tileset.image && tileset.columns) {
              const tilesPerRow = tileset.columns;
              const tileX = localId % tilesPerRow;
              const tileY = Math.floor(localId / tilesPerRow);

              // Calculate source coordinates based on tileset's tile size
              const sourceX = tileX * tileset.tileWidth;
              const sourceY = tileY * tileset.tileHeight;

              // Calculate destination size based on map's tile size
              const scaledTileWidth = this.tileWidth * scale;
              const scaledTileHeight = this.tileHeight * scale;

              // Draw the tile scaled to match the map's tile size
              context.drawImage(
                tileset.image,
                sourceX,
                sourceY,
                tileset.tileWidth,
                tileset.tileHeight,
                Math.round(destX),
                Math.round(destY) - scaledTileHeight,
                scaledTileWidth * 2, // Multiply by 2 since tileset is 32x32 but map is 16x16
                scaledTileHeight * 2,
              );
            }
          } catch (error) {
            console.warn(`Failed to draw tile at (${x},${y}) with ID ${tileId}:`, error);
          }
        }
      }
    });

    // Restore context state
    context.restore();
  }

  private findTilesetForGid(gid: number): TileSet | undefined {
    // Search through tilesets to find the one that contains this gid
    for (let i = this.tilesets.length - 1; i >= 0; i--) {
      const tileset = this.tilesets[i];
      if (gid >= tileset.firstGid) {
        return tileset;
      }
    }
    return undefined;
  }

  getLoadingProgress(): number {
    return this.loadingProgress;
  }

  isMapLoaded(): boolean {
    return this.isLoaded;
  }
}
