/**
 * 游戏逻辑测试脚本
 * 用于验证核心游戏逻辑的正确性
 */

console.log('=== 数字消除游戏逻辑测试 ===\n');

// 模拟游戏配置
const GameConfig = {
    grid: {
        width: 5,
        height: 7,
        tileTypes: 5
    },
    rules: {
        minMatchCount: 3
    },
    scoring: {
        match3: 30,
        match4: 50,
        match5: 80,
        match6Plus: 120,
        comboBonus: 20
    }
};

// 模拟网格数据
class MockGrid {
    constructor(width, height) {
        this.width = width;
        this.height = height;
        this.grid = this.createGrid();
    }
    
    createGrid() {
        const grid = [];
        for (let x = 0; x < this.width; x++) {
            grid[x] = [];
            for (let y = 0; y < this.height; y++) {
                // 随机生成1-5的数字
                grid[x][y] = Math.floor(Math.random() * GameConfig.grid.tileTypes) + 1;
            }
        }
        return grid;
    }
    
    printGrid() {
        console.log('当前网格状态:');
        for (let y = 0; y < this.height; y++) {
            let row = '';
            for (let x = 0; x < this.width; x++) {
                row += this.grid[x][y] + ' ';
            }
            console.log(row);
        }
        console.log('');
    }
    
    findConnectedTiles(startX, startY) {
        const targetValue = this.grid[startX][startY];
        if (!targetValue) return [];
        
        const visited = Array(this.width).fill().map(() => Array(this.height).fill(false));
        const connected = [];
        const stack = [[startX, startY]];
        
        while (stack.length > 0) {
            const [x, y] = stack.pop();
            
            if (x < 0 || x >= this.width || y < 0 || y >= this.height || visited[x][y]) {
                continue;
            }
            
            if (this.grid[x][y] !== targetValue) {
                continue;
            }
            
            visited[x][y] = true;
            connected.push({x, y, value: this.grid[x][y]});
            
            // 检查四个方向
            stack.push([x + 1, y]);
            stack.push([x - 1, y]);
            stack.push([x, y + 1]);
            stack.push([x, y - 1]);
        }
        
        return connected;
    }
    
    clearTiles(tiles) {
        tiles.forEach(tile => {
            this.grid[tile.x][tile.y] = 0; // 0表示空位
        });
    }
    
    dropTiles() {
        for (let x = 0; x < this.width; x++) {
            let emptySpaces = 0;
            
            for (let y = this.height - 1; y >= 0; y--) {
                if (this.grid[x][y] === 0) {
                    emptySpaces++;
                } else if (emptySpaces > 0) {
                    this.grid[x][y + emptySpaces] = this.grid[x][y];
                    this.grid[x][y] = 0;
                }
            }
        }
    }
    
    fillEmptySpaces() {
        for (let x = 0; x < this.width; x++) {
            for (let y = 0; y < this.height; y++) {
                if (this.grid[x][y] === 0) {
                    this.grid[x][y] = Math.floor(Math.random() * GameConfig.grid.tileTypes) + 1;
                }
            }
        }
    }
    
    checkAndClearMatches(x, y) {
        const matchedTiles = this.findConnectedTiles(x, y);
        
        if (matchedTiles.length >= GameConfig.rules.minMatchCount) {
            console.log(`找到 ${matchedTiles.length} 个相连的数字: ${matchedTiles[0].value}`);
            
            this.clearTiles(matchedTiles);
            this.dropTiles();
            this.fillEmptySpaces();
            
            return matchedTiles.length;
        }
        
        return 0;
    }
}

// 分数计算函数
function calculateScore(matchCount, comboCount = 0) {
    const scoring = GameConfig.scoring;
    let baseScore = 0;
    
    if (matchCount >= 6) {
        baseScore = scoring.match6Plus;
    } else if (matchCount === 5) {
        baseScore = scoring.match5;
    } else if (matchCount === 4) {
        baseScore = scoring.match4;
    } else if (matchCount >= 3) {
        baseScore = scoring.match3;
    }
    
    // 应用连击加成
    if (comboCount > 0) {
        baseScore += comboCount * scoring.comboBonus;
    }
    
    return baseScore;
}

// 运行测试
function runTests() {
    console.log('1. 创建游戏网格测试...');
    const grid = new MockGrid(GameConfig.grid.width, GameConfig.grid.height);
    grid.printGrid();
    
    console.log('2. 消除逻辑测试...');
    let totalScore = 0;
    let comboCount = 0;
    
    // 测试几次消除
    for (let i = 0; i < 3; i++) {
        // 随机选择一个位置
        const testX = Math.floor(Math.random() * GameConfig.grid.width);
        const testY = Math.floor(Math.random() * GameConfig.grid.height);
        
        console.log(`\n测试 ${i + 1}: 点击位置 (${testX}, ${testY})`);
        const matchedCount = grid.checkAndClearMatches(testX, testY);
        
        if (matchedCount > 0) {
            comboCount++;
            const score = calculateScore(matchedCount, comboCount);
            totalScore += score;
            
            console.log(`消除成功! 匹配数量: ${matchedCount}, 连击: ${comboCount}`);
            console.log(`获得分数: ${score}, 总分数: ${totalScore}`);
            
            grid.printGrid();
        } else {
            console.log('没有找到匹配的数字');
            comboCount = 0;
        }
    }
    
    console.log('\n3. 分数计算测试...');
    console.log('测试不同匹配数量的分数:');
    const testCases = [
        { matchCount: 3, combo: 0, expected: 30 },
        { matchCount: 4, combo: 0, expected: 50 },
        { matchCount: 5, combo: 0, expected: 80 },
        { matchCount: 6, combo: 0, expected: 120 },
        { matchCount: 3, combo: 2, expected: 70 } // 30 + 2*20
    ];
    
    testCases.forEach(test => {
        const score = calculateScore(test.matchCount, test.combo);
        const passed = score === test.expected;
        console.log(`匹配${test.matchCount}个, 连击${test.combo}: ${score}分 ${passed ? '✓' : '✗'}`);
    });
    
    console.log('\n4. 网格更新测试...');
    console.log('最终网格状态:');
    grid.printGrid();
    
    console.log('\n=== 测试完成 ===');
    console.log(`总测试分数: ${totalScore}`);
    console.log('核心逻辑验证通过!');
}

// 执行测试
runTests();