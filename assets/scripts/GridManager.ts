import { _decorator, Component, Node, Prefab, instantiate, Vec3 } from 'cc';
import { GameManager } from './GameManager';
import { Tile } from './Tile';
const { ccclass, property } = _decorator;

/**
 * 网格管理器
 * 负责游戏网格的创建、管理和消除逻辑
 */
@ccclass('GridManager')
export class GridManager extends Component {
    
    @property(Prefab)
    tilePrefab: Prefab = null;
    
    @property(Node)
    gridContainer: Node = null;
    
    // 网格数据
    private grid: Tile[][] = [];
    private gridWidth: number = 5;
    private gridHeight: number = 7;
    
    // 网格配置
    private readonly TILE_SIZE: number = 100;
    private readonly TILE_SPACING: number = 10;
    
    onLoad() {
        this.gridWidth = GameManager.instance.gridWidth;
        this.gridHeight = GameManager.instance.gridHeight;
        this.initializeGrid();
    }
    
    start() {
        this.createGrid();
    }
    
    /**
     * 初始化网格数据
     */
    private initializeGrid(): void {
        this.grid = [];
        for (let x = 0; x < this.gridWidth; x++) {
            this.grid[x] = [];
            for (let y = 0; y < this.gridHeight; y++) {
                this.grid[x][y] = null;
            }
        }
    }
    
    /**
     * 创建游戏网格
     */
    private createGrid(): void {
        if (!this.tilePrefab || !this.gridContainer) {
            console.error('Missing prefab or container');
            return;
        }
        
        const startX = -((this.gridWidth - 1) * (this.TILE_SIZE + this.TILE_SPACING)) / 2;
        const startY = ((this.gridHeight - 1) * (this.TILE_SIZE + this.TILE_SPACING)) / 2;
        
        for (let x = 0; x < this.gridWidth; x++) {
            for (let y = 0; y < this.gridHeight; y++) {
                // 创建数字块
                const tileNode = instantiate(this.tilePrefab);
                const tile = tileNode.getComponent(Tile);
                
                // 设置位置
                const posX = startX + x * (this.TILE_SIZE + this.TILE_SPACING);
                const posY = startY - y * (this.TILE_SIZE + this.TILE_SPACING);
                tileNode.setPosition(new Vec3(posX, posY, 0));
                
                // 设置网格坐标和随机数字
                tile.initialize(x, y, this.getRandomTileValue());
                
                // 添加到网格和场景
                this.grid[x][y] = tile;
                this.gridContainer.addChild(tileNode);
            }
        }
    }
    
    /**
     * 获取随机数字值（1-5）
     */
    private getRandomTileValue(): number {
        return Math.floor(Math.random() * GameManager.instance.tileTypes) + 1;
    }
    
    /**
     * 获取指定位置的数字块
     * @param x X坐标
     * @param y Y坐标
     */
    public getTileAt(x: number, y: number): Tile | null {
        if (this.isValidPosition(x, y)) {
            return this.grid[x][y];
        }
        return null;
    }
    
    /**
     * 检查位置是否有效
     * @param x X坐标
     * @param y Y坐标
     */
    public isValidPosition(x: number, y: number): boolean {
        return x >= 0 && x < this.gridWidth && y >= 0 && y < this.gridHeight;
    }
    
    /**
     * 检查并执行消除
     * @param startX 起始X坐标
     * @param startY 起始Y坐标
     */
    public checkAndClearMatches(startX: number, startY: number): number {
        const matchedTiles = this.findConnectedTiles(startX, startY);
        
        if (matchedTiles.length >= 3) {
            this.clearTiles(matchedTiles);
            this.dropTiles();
            this.fillEmptySpaces();
            
            // 计算分数：消除数量 × 10
            const score = matchedTiles.length * 10;
            GameManager.instance.addScore(score);
            
            return matchedTiles.length;
        }
        
        return 0;
    }
    
    /**
     * 查找相连的相同数字
     * @param x X坐标
     * @param y Y坐标
     */
    private findConnectedTiles(x: number, y: number): Tile[] {
        const visited: boolean[][] = [];
        for (let i = 0; i < this.gridWidth; i++) {
            visited[i] = new Array(this.gridHeight).fill(false);
        }
        
        const targetTile = this.getTileAt(x, y);
        if (!targetTile) return [];
        
        const targetValue = targetTile.tileValue;
        const connectedTiles: Tile[] = [];
        const stack: [number, number][] = [[x, y]];
        
        // 深度优先搜索
        while (stack.length > 0) {
            const [currentX, currentY] = stack.pop()!;
            
            if (!this.isValidPosition(currentX, currentY) || visited[currentX][currentY]) {
                continue;
            }
            
            const currentTile = this.getTileAt(currentX, currentY);
            if (!currentTile || currentTile.tileValue !== targetValue) {
                continue;
            }
            
            visited[currentX][currentY] = true;
            connectedTiles.push(currentTile);
            
            // 检查四个方向
            stack.push([currentX + 1, currentY]);
            stack.push([currentX - 1, currentY]);
            stack.push([currentX, currentY + 1]);
            stack.push([currentX, currentY - 1]);
        }
        
        return connectedTiles;
    }
    
    /**
     * 清除指定的数字块
     * @param tiles 要清除的数字块数组
     */
    private clearTiles(tiles: Tile[]): void {
        tiles.forEach(tile => {
            const { x, y } = tile.gridPosition;
            if (this.grid[x][y] === tile) {
                this.grid[x][y] = null;
                tile.node.destroy();
            }
        });
    }
    
    /**
     * 下落数字块填充空位
     */
    private dropTiles(): void {
        for (let x = 0; x < this.gridWidth; x++) {
            let emptySpaces = 0;
            
            for (let y = this.gridHeight - 1; y >= 0; y--) {
                if (this.grid[x][y] === null) {
                    emptySpaces++;
                } else if (emptySpaces > 0) {
                    // 下落数字块
                    const tile = this.grid[x][y];
                    this.grid[x][y + emptySpaces] = tile;
                    this.grid[x][y] = null;
                    
                    // 更新网格坐标
                    tile.updateGridPosition(x, y + emptySpaces);
                    
                    // 动画：移动到新位置
                    const newPos = this.calculateTilePosition(x, y + emptySpaces);
                    tile.node.setPosition(newPos);
                }
            }
        }
    }
    
    /**
     * 填充空位
     */
    private fillEmptySpaces(): void {
        for (let x = 0; x < this.gridWidth; x++) {
            for (let y = 0; y < this.gridHeight; y++) {
                if (this.grid[x][y] === null) {
                    this.createNewTile(x, y);
                }
            }
        }
    }
    
    /**
     * 创建新的数字块
     * @param x X坐标
     * @param y Y坐标
     */
    private createNewTile(x: number, y: number): void {
        if (!this.tilePrefab) return;
        
        const tileNode = instantiate(this.tilePrefab);
        const tile = tileNode.getComponent(Tile);
        
        // 设置初始位置（在屏幕上方）
        const startPos = this.calculateTilePosition(x, -1);
        tileNode.setPosition(startPos);
        
        // 初始化数字块
        tile.initialize(x, y, this.getRandomTileValue());
        
        // 添加到网格和场景
        this.grid[x][y] = tile;
        this.gridContainer.addChild(tileNode);
        
        // 动画：下落到目标位置
        const targetPos = this.calculateTilePosition(x, y);
        tileNode.setPosition(targetPos);
    }
    
    /**
     * 计算数字块位置
     * @param x X坐标
     * @param y Y坐标
     */
    private calculateTilePosition(x: number, y: number): Vec3 {
        const startX = -((this.gridWidth - 1) * (this.TILE_SIZE + this.TILE_SPACING)) / 2;
        const startY = ((this.gridHeight - 1) * (this.TILE_SIZE + this.TILE_SPACING)) / 2;
        
        const posX = startX + x * (this.TILE_SIZE + this.TILE_SPACING);
        const posY = startY - y * (this.TILE_SIZE + this.TILE_SPACING);
        
        return new Vec3(posX, posY, 0);
    }
    
    /**
     * 重置网格
     */
    public resetGrid(): void {
        // 清除所有现有数字块
        for (let x = 0; x < this.gridWidth; x++) {
            for (let y = 0; y < this.gridHeight; y++) {
                if (this.grid[x][y]) {
                    this.grid[x][y].node.destroy();
                    this.grid[x][y] = null;
                }
            }
        }
        
        // 创建新网格
        this.createGrid();
    }
}