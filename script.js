/**
 * UTILS: KOREAN PARTICLE RESOLVER
 */
function resolveKoreanParticles(text) {
    return text.replace(/(\S)\((을\/를|이\/가|은\/는|와\/과)\)/g, (match, prevChar, particles) => {
        const charCode = prevChar.charCodeAt(0);
        const isHangul = charCode >= 0xAC00 && charCode <= 0xD7A3;
        
        let hasBatchim = false;
        if (isHangul) {
            hasBatchim = (charCode - 0xAC00) % 28 !== 0;
        } else {
            // Basic heuristic for Numbers
            if (/[013678]/.test(prevChar)) hasBatchim = true;
        }

        const [first, second] = particles.split('/');
        
        // 와/과 order is opposite (Vowel/Consonant)
        if (particles === '와/과') {
            return prevChar + (hasBatchim ? second : first);
        } else {
            return prevChar + (hasBatchim ? first : second);
        }
    });
}

function normalizeRecipes() {
    RECIPES_DB.forEach(recipe => {
        const optional = recipe.optional || [];
        if (optional.length === 0) return;

        const stepItems = recipe.steps.map(s => s.item);
        const hasOptionalStep = optional.some(opt => stepItems.includes(opt));

        if (!hasOptionalStep) {
            // Add a step for the first optional ingredient
            const target = optional[0];
            // Insert before the last step (usually 'cooking all' or 'plating')
            const insertIndex = Math.max(0, recipe.steps.length - 1);
            
            let action = "다듬기";
            if (['대파', '양파', '당근', '고추', '마늘', '김치', '과일', '양배추', '포도'].includes(target)) action = "썰기";
            if (['소금', '후추', '참기름', '깨', '설탕', '고춧가루', '계피', '계피가루'].includes(target)) action = "간하기";
            if (['치즈', '버터', '건포도', '견과류'].includes(target)) action = "담기";
            
            recipe.steps.splice(insertIndex, 0, { action: action, item: target });
        }
    });
}
normalizeRecipes();

/**
 * RICH TEXT LOGIC
 */
function getRichActionLog(name, action, item, isSuccess, isCoop = false) {
    const prefix = isCoop ? `[협동] ${name}` : name;
    
    // Base Format with markers
    let desc = `${prefix}(이/가) ${item} ${action}(을/를) 시도했습니다.`; 
    
    // Pick Random Script
    const scripts = ACTION_SCRIPTS[action] || {};
    const candidates = isSuccess ? scripts.success : scripts.fail;
    
    if (candidates && candidates.length > 0) {
        const rawScript = candidates[Math.floor(Math.random() * candidates.length)];
        desc = rawScript.replace("{item}", item);
        desc = `${prefix}${desc}`;
    }
    
    // Resolve Josa
    const finalDesc = resolveKoreanParticles(desc);
    
    return { text: finalDesc, isSuccess };
}

/**
 * STATE MANAGEMENT
 */
let state = {
    players: [],
    mode: 'individual', 
    status: 'idle', 
    turn: 0,
    logs: [],
    coopRecipes: [], 
};

const $ = (id) => document.getElementById(id);

/**
 * ROSTER FUNCTIONS
 */
function addPlayer() {
    if (state.status !== 'idle') return alert("게임이 이미 시작되어 참가자를 추가할 수 없습니다.");
    if (state.players.length >= 14) return alert("최대 14명까지만 가능합니다.");
    const name = $('inputName').value.trim();
    const stat = parseInt($('inputStat').value);

    if (!name) return alert("이름을 입력하세요.");
    if (state.players.find(p => p.name === name)) return alert("이미 존재하는 이름입니다.");

    state.players.push({
        name,
        stat,
        moneySpent: 0,
        inventory: [], 
        targetRecipe: null,
        currentAction: "대기",
        progress: 0, 
        statusLogs: [],
        result: null, 
        essentialSuccessCount: 0,
        essentialFailCount: 0,
        optionalSuccessCount: 0,
        cookingStepIndex: 0
    });

    $('inputName').value = '';
    renderRoster();
}

function renderRoster() {
    const list = $('playerList');
    list.innerHTML = '';
    $('playerCount').innerText = state.players.length;

    state.players.forEach(p => {
        const li = document.createElement('li');
        li.className = "flex justify-between items-center bg-white border border-stone-200 p-3 rounded-lg shadow-sm cursor-pointer hover:bg-orange-50 transition";
        li.innerHTML = `
            <div class="flex items-center gap-2">
                <div class="w-8 h-8 bg-stone-200 rounded-full flex items-center justify-center text-xs font-bold text-gray-600">Lv.${p.stat}</div>
                <span class="font-medium text-gray-800">${p.name}</span>
            </div>
            <button onclick="removePlayer('${p.name}')" class="text-stone-400 hover:text-red-500 transition"><i class="fas fa-trash-alt"></i></button>
        `;
        li.ondblclick = () => openEditModal(p.name);
        list.appendChild(li);
    });

    if (state.status === 'idle') updateTable();
}

function removePlayer(name) {
    if (state.status !== 'idle') return alert("게임 진행 중에는 삭제할 수 없습니다.");
    state.players = state.players.filter(p => p.name !== name);
    renderRoster();
}

function openEditModal(name) {
    if (state.status !== 'idle') return alert("게임 진행 중에는 수정할 수 없습니다.");
    const p = state.players.find(p => p.name === name);
    if (!p) return;

    $('editOriginalName').value = p.name;
    $('editName').value = p.name;
    $('editStat').value = p.stat;
    $('editStatVal').innerText = p.stat;
    $('editModal').classList.remove('hidden');
}

function closeEditModal() {
    $('editModal').classList.add('hidden');
}

function saveEditPlayer() {
    const originalName = $('editOriginalName').value;
    const newName = $('editName').value.trim();
    const newStat = parseInt($('editStat').value);

    if (!newName) return alert("이름을 입력하세요.");
    if (newName !== originalName && state.players.find(p => p.name === newName)) return alert("중복된 이름입니다.");

    const pIndex = state.players.findIndex(p => p.name === originalName);
    state.players[pIndex].name = newName;
    state.players[pIndex].stat = newStat;

    closeEditModal();
    renderRoster();
}

function resetGame() {
    if (!confirm("현재 명단을 유지하고 게임을 다시 시작하시겠습니까?")) return;
        
    state.status = 'idle';
    state.turn = 0;
    state.logs = [];
    state.coopRecipes = [];

    // Reset Players but keep name/stat
    state.players.forEach(p => {
        p.moneySpent = 0;
        p.inventory = [];
        p.targetRecipe = null;
        p.currentAction = "대기";
        p.progress = 0;
        p.statusLogs = [];
        p.result = null;
        p.essentialSuccessCount = 0;
        p.essentialFailCount = 0;
        p.optionalSuccessCount = 0;
        p.cookingStepIndex = 0;
    });

    // UI Reset
    $('logContainer').innerHTML = '<div class="text-center text-gray-400 text-sm italic py-4">주방이 오픈 준비 중입니다...</div>';
    $('statusTableBody').innerHTML = '<tr><td colspan="6" class="p-8 text-center text-gray-400 italic">참가자를 등록하고 요리를 시작해주세요.</td></tr>';
    
    $('startBtn').classList.remove('hidden');
    $('nextBtn').classList.add('hidden');
    $('finishBtns').classList.add('hidden');
    $('gameMode').disabled = false;
    
    // Enable Add Player inputs
    $('inputName').disabled = false;
    $('inputStat').disabled = false;
    $('addPlayerBtn').disabled = false;
    
    // Reset Toggle Button
    const toggleBtn = document.getElementById('toggleViewBtn');
    if(toggleBtn) toggleBtn.innerText = "결과 보기";

    switchTab('status');
    renderRoster();
    addLog("시스템: 게임이 초기화되었습니다.", "info");
}

function toggleResultLog() {
    const btn = $('toggleViewBtn');
    const isResultTab = !$('view-result').classList.contains('hidden');
    
    if (isResultTab) {
        switchTab('logs');
        btn.innerText = "결과 보기";
    } else {
        switchTab('result');
        btn.innerText = "로그 보기";
    }
}

/**
 * GAME ENGINE
 */
function startGame() {
    if (state.players.length === 0) return alert("참가자가 없습니다.");
    
    state.mode = $('gameMode').value;
    state.status = 'shopping';
    state.turn = 1;
    state.logs = [];
    
    state.players.forEach(p => {
        p.moneySpent = 0;
        p.inventory = [];
        p.currentAction = "장보기 준비";
        p.progress = 0;
        p.essentialSuccessCount = 0;
        p.essentialFailCount = 0;
        p.optionalSuccessCount = 0;
        p.cookingStepIndex = 0;
        p.result = null;

        if (state.mode === 'individual') {
            p.targetRecipe = RECIPES_DB[Math.floor(Math.random() * RECIPES_DB.length)];
        }
    });

    if (state.mode === 'coop') {
        const dishCount = Math.max(1, Math.floor(state.players.length / 2));
        state.coopRecipes = [];

        // Shuffle logic
        const shuffledRecipes = [...RECIPES_DB].sort(() => 0.5 - Math.random());
        const countToSelect = Math.min(dishCount, shuffledRecipes.length);
        state.coopRecipes = shuffledRecipes.slice(0, countToSelect);

        state.players.forEach(p => p.targetRecipe = state.coopRecipes[0]); 
    }

    // Button States
    $('startBtn').classList.add('hidden');
    $('nextBtn').classList.remove('hidden');
    $('finishBtns').classList.add('hidden');
    $('gameMode').disabled = true;

    // Disable Add Player inputs
    $('inputName').disabled = true;
    $('inputStat').disabled = true;
    $('addPlayerBtn').disabled = true;

    switchTab('logs');
    
    $('logContainer').innerHTML = ''; 
    addLog(`👨‍🍳 오늘의 요리 시작!`, 'info');
    
    if (state.mode === 'coop') {
        const recipeNames = state.coopRecipes.map(r => r.name).join(", ");
        addLog(`📢 오늘의 단체 미션: [${recipeNames}] 만들기!`, 'info');
    } else {
        addLog(`📢 모두가 요리 구상을 완료했습니다.`, 'info');
    }

    updateTable();
}

function nextTurn() {
    if (state.status === 'finished') return;

    addLog(`⏱ TURN ${state.turn}`, 'info');

    if (state.status === 'shopping') {
        processShoppingPhase();
    } else if (state.status === 'cooking') {
        processCookingPhase();
    }

    state.turn++;
    updateTable();
}

/**
 * PHASE: SHOPPING
 */
function processShoppingPhase() {
    const locations = ["마트", "전통시장", "24시 편의점"];
    let shoppingCompleteCount = 0;

    // 1. Calculate Needs (Global for Coop, Local for Individual)
    let allNeededIngredients = [];
    if (state.mode === 'coop') {
        state.coopRecipes.forEach(r => {
            allNeededIngredients.push(...r.essential, ...r.optional);
        });
    }

    // 2. Pre-calculate Global Inventory for Coop Logic
    let globalInventory = [];
    if (state.mode === 'coop') {
        state.players.forEach(p => {
            p.inventory.forEach(i => globalInventory.push(i.name));
        });
    }

    state.players.forEach(p => {
        const targetRecipes = state.mode === 'individual' ? [p.targetRecipe] : state.coopRecipes;
        const currentInventoryNames = state.mode === 'individual' 
            ? p.inventory.map(i => i.name) 
            : globalInventory; 
        
        let neededCount = 0;
        let myNeededIngredients = state.mode === 'individual' ? [] : allNeededIngredients;

        if (state.mode === 'individual') {
            targetRecipes.forEach(r => {
                neededCount += r.essential.length + r.optional.length + 2;
                myNeededIngredients.push(...r.essential, ...r.optional);
            });
        } else {
            // Coop needs calculation
            targetRecipes.forEach(r => {
                neededCount += r.essential.length + r.optional.length + 2;
            });
        }

        const hasCount = currentInventoryNames.length;

        if (hasCount >= neededCount) {
            shoppingCompleteCount++;
            p.currentAction = "장보기 완료";
            return; 
        }

        const loc = locations[Math.floor(Math.random() * locations.length)];
        const buyCount = Math.floor(Math.random() * 3) + 1; 
        let boughtItems = [];
        let successCount = 0;

        for(let i=0; i<buyCount; i++) {
            const chance = SUCCESS_RATES[p.stat];
            const isSuccess = Math.random() * 100 < chance;

            let itemToBuy = null;

            if (isSuccess) {
                const neededNotOwned = myNeededIngredients.filter(ing => !currentInventoryNames.includes(ing));
                
                if (neededNotOwned.length > 0) {
                    const name = neededNotOwned[Math.floor(Math.random() * neededNotOwned.length)];
                    itemToBuy = INGREDIENTS_DB.find(db => db.name === name);
                    successCount++;
                } else {
                    itemToBuy = INGREDIENTS_DB[Math.floor(Math.random() * INGREDIENTS_DB.length)];
                }
            } else {
                const unnecessary = INGREDIENTS_DB.filter(db => !myNeededIngredients.includes(db.name));
                if (unnecessary.length > 0) {
                    itemToBuy = unnecessary[Math.floor(Math.random() * unnecessary.length)];
                } else {
                    itemToBuy = INGREDIENTS_DB[Math.floor(Math.random() * INGREDIENTS_DB.length)];
                }
            }

            if (itemToBuy) {
                boughtItems.push(itemToBuy.name);
                const newItem = { ...itemToBuy, used: false };

                p.inventory.push(newItem);
                p.moneySpent += itemToBuy.price;
                
                if (state.mode === 'coop') globalInventory.push(itemToBuy.name);
                else currentInventoryNames.push(itemToBuy.name);
            }
        }

        p.currentAction = `${loc}에서 구매`;
        if (boughtItems.length > 0) {
            let flavortext = "";
            if (successCount === buyCount) flavortext = "계획대로 완벽하게 구매했습니다!";
            else if (successCount > 0) flavortext = "필요한 물건과 눈에 띄는 물건을 같이 샀습니다.";
            else flavortext = "충동구매의 유혹을 이기지 못했습니다...";

            const msg = `${p.name} 🛒 ${loc} 쇼핑: ${boughtItems.join(', ')}(을/를) 샀습니다. ${flavortext}`;
            addLog(resolveKoreanParticles(msg), 'normal');
        } else {
            addLog(resolveKoreanParticles(`${p.name} 🛒 ${loc}(을/를) 헤매다 빈손으로 나왔습니다.`), 'fail');
        }
    });

    if (shoppingCompleteCount === state.players.length) {
        state.status = 'cooking';
        addLog(`\n🔔 모든 장보기가 끝났습니다! 본격적으로 요리를 시작합니다.`, 'info');
        
        if (state.mode === 'coop') {
            state.coopTotalSteps = [];
            state.coopRecipes.forEach(r => {
                r.steps.forEach(s => state.coopTotalSteps.push({...s, recipeName: r.name}));
            });
            state.coopProgressIndex = 0;
        }
    }
}

/**
 * HELPER: Mark Used Item (Individual)
 */
function markItemUsed(inventory, itemStepName) {
    let found = inventory.find(i => i.name === itemStepName && !i.used);
    
    if (!found && CATEGORY_MAP[itemStepName]) {
        const candidates = CATEGORY_MAP[itemStepName];
        found = inventory.find(i => candidates.includes(i.name) && !i.used);
    }

    if (found) {
        found.used = true;
        return true;
    }
    return false;
}

/**
 * HELPER: Mark Used Item (Coop Global Search)
 */
function markGlobalItemUsed(itemStepName) {
    for (const p of state.players) {
        if (markItemUsed(p.inventory, itemStepName)) {
            return true; 
        }
    }
    return false;
}


/**
 * PHASE: COOKING
 */
function processCookingPhase() {
    let completedCount = 0;

    if (state.mode === 'individual') {
        state.players.forEach(p => {
            if (p.result) { 
                completedCount++;
                p.currentAction = "요리 완성";
                return;
            }

            const recipe = p.targetRecipe;
            const step = recipe.steps[p.cookingStepIndex];

            if (!step) {
                finalizeDish(p);
                completedCount++;
                return;
            }

            markItemUsed(p.inventory, step.item);

            const chance = SUCCESS_RATES[p.stat];
            const roll = Math.random() * 100;
            const isSuccess = roll < chance;

            p.currentAction = `${step.action}`;
            p.progress = Math.floor(((p.cookingStepIndex) / recipe.steps.length) * 100);

            const logData = getRichActionLog(p.name, step.action, step.item, isSuccess);
            addLog(logData.text, isSuccess ? 'success' : 'fail');
            
            if (isSuccess) {
                if (recipe.essential.includes(step.item)) p.essentialSuccessCount++;
                if (recipe.optional.includes(step.item)) p.optionalSuccessCount++;
            } else {
                if (recipe.essential.includes(step.item)) p.essentialFailCount++;
            }

            p.cookingStepIndex++;
            if (p.cookingStepIndex >= recipe.steps.length) {
                p.progress = 100;
                finalizeDish(p);
                completedCount++;
            }
        });
    } else {
        // CO-OP MODE
        const totalSteps = state.coopTotalSteps.length;
        if (state.coopProgressIndex >= totalSteps) {
            finishGame();
            return;
        }

        const availPlayers = [...state.players].sort(() => Math.random() - 0.5);
        
        while(availPlayers.length > 0 && state.coopProgressIndex < totalSteps) {
            const p1 = availPlayers.pop();
            const currentStep = state.coopTotalSteps[state.coopProgressIndex];
            
            markGlobalItemUsed(currentStep.item);

            let isPair = false;
            let p2 = null;
            let successChance = SUCCESS_RATES[p1.stat];

            if (availPlayers.length > 0) {
                p2 = availPlayers.pop();
                isPair = true;
                const avgStat = (p1.stat + p2.stat) / 2;
                let baseChance = SUCCESS_RATES[Math.floor(avgStat)] || 55; 
                if (avgStat % 1 !== 0) baseChance += 5; 
                successChance = baseChance + 10; 
                if (successChance > 100) successChance = 100;
            }

            const roll = Math.random() * 100;
            const isSuccess = roll < successChance;
            
            state.coopProgressIndex++;

            const targetR = state.coopRecipes.find(r => r.name === currentStep.recipeName);
            if (!targetR.successCount) { targetR.successCount=0; targetR.failCount=0; targetR.optCount=0; }

            let logMsg = "";
            let logType = isSuccess ? 'success' : 'fail';
            
            if (isPair) {
                const combinedName = `${p1.name}&${p2.name}`;
                const logData = getRichActionLog(combinedName, currentStep.action, currentStep.item, isSuccess, true);
                logMsg = logData.text;
                p1.currentAction = `협력(${p2.name}): ${currentStep.action}`;
                p2.currentAction = `협력(${p1.name}): ${currentStep.action}`;
            } else {
                const logData = getRichActionLog(p1.name, currentStep.action, currentStep.item, isSuccess, false);
                logMsg = logData.text;
                p1.currentAction = `${currentStep.action}`;
            }

            addLog(logMsg, logType);

            if (isSuccess) {
                if (targetR.essential.includes(currentStep.item)) targetR.successCount++;
                if (targetR.optional.includes(currentStep.item)) targetR.optCount++;
            } else {
                if (targetR.essential.includes(currentStep.item)) targetR.failCount++;
            }
        }

        // 남은 플레이어들은 쉬기 처리
        availPlayers.forEach(p => {
            p.currentAction = "쉬기";
        });

        const globalProgress = Math.floor((state.coopProgressIndex / totalSteps) * 100);
        state.players.forEach(p => p.progress = globalProgress);

        if (state.coopProgressIndex >= totalSteps) {
            completedCount = state.players.length;
            
            state.coopRecipes.forEach(r => {
                let prefix = "";
                let finalName = r.name;
                const esNeeded = r.essential.length;
                
                if (r.failCount >= 2) {
                     prefix = "어쩌다 만든";
                     const other = RECIPES_DB.filter(x => x.id !== r.id);
                     if (other.length > 0) finalName = other[Math.floor(Math.random()*other.length)].name;
                     else finalName = "정체불명 스튜";
                } else if (r.successCount >= esNeeded - 1) {
                    if (r.optCount >= 1) prefix = "맛있는";
                    else prefix = "평범한";
                } else {
                    prefix = "실패한";
                }
                
                r.finalResultName = `${prefix} ${finalName}`;
                addLog(` 완성! [${r.finalResultName}] - 수고하셨습니다!`, 'bonus');
            });
        }
    }

    if (completedCount === state.players.length) {
        finishGame();
    }
}

function finalizeDish(p) {
    const r = p.targetRecipe;
    let prefix = "";
    let finalName = r.name;
    let type = "success";

    const esNeeded = r.essential.length;
    const esSuccess = p.essentialSuccessCount;
    
    if (p.essentialFailCount >= 2) {
        prefix = "어쩌다 만든";
        type = "fail"; 
        const other = RECIPES_DB.filter(x => x.id !== r.id);
        if (other.length > 0) finalName = other[Math.floor(Math.random()*other.length)].name;
        else finalName = "괴식";
    } 
    else if (esSuccess >= esNeeded - 1) {
        if (p.optionalSuccessCount >= 1) {
            prefix = "완벽한";
            type = "perfect";
        } else {
            prefix = "괜찮은"; 
            type = "success";
        }
    } 
    else {
        prefix = "실패한";
        type = "fail";
    }

    p.result = {
        finalDishName: `${prefix} ${finalName}`.trim(),
        type: type
    };
    p.currentAction = "요리 완성";
    addLog(`🍽 ${p.name}의 요리 완성: [${p.result.finalDishName}]`, 'bonus');
}

function finishGame() {
    state.status = 'finished';
    $('nextBtn').classList.add('hidden');
    $('finishBtns').classList.remove('hidden'); 
    addLog(`🎉 모든 과정이 종료되었습니다. 왼쪽의 '결과 보기' 버튼을 눌러 영수증을 확인하세요.`, 'info');
    generateReceipt();
}

/**
 * UI UPDATES
 */
function addLog(msg, type = 'normal') {
    const div = document.createElement('div');
    
    let typeClass = "border-l-4 border-gray-300 bg-white";
    let icon = "";

    switch(type) {
        case 'success': 
            typeClass = "log-success"; 
            break;
        case 'fail': 
            typeClass = "log-fail"; 
            break;
        case 'info': 
            typeClass = "log-info text-blue-800 font-bold"; 
            break;
        case 'bonus': 
            typeClass = "log-bonus text-purple-800 font-bold"; 
            icon = "<i class='fas fa-star text-yellow-400 mr-2'></i>";
            break;
        default:
            typeClass = "border-l-4 border-gray-300 bg-white";
    }

    div.className = `log-card ${typeClass} text-sm animate-slide-in`;
    div.innerHTML = `${icon}${msg}`;
    
    const container = $('logContainer');
    container.appendChild(div);
    $('logAnchor').scrollIntoView({ behavior: 'smooth' });
    
    state.logs.push({ msg, type });
}

function updateTable() {
    const tbody = $('statusTableBody');
    tbody.innerHTML = '';

    state.players.forEach(p => {
        let recipeName = "-";
        
        if (state.status !== 'idle') {
            if (state.mode === 'individual' && p.targetRecipe) {
                recipeName = p.targetRecipe.name;
            } else if (state.mode === 'coop' && state.coopRecipes.length > 0) {
                recipeName = "단체 요리";
            }
        }

        // 각자 인벤토리 표시
        const inv = p.inventory;
        // 수정: 쉼표로 연결하고 자동 줄바꿈 (inline 요소 사용)
        const invStr = inv.map((i, idx) => {
            const content = i.used ? `<span class="line-through text-gray-400">${i.name}</span>` : `<span>${i.name}</span>`;
            return content + (idx < inv.length - 1 ? ", " : "");
        }).join('') || "<span class='text-gray-300'>빈 가방</span>";
        
        // 각자 비용 표시
        const cost = p.moneySpent;

        const tr = document.createElement('tr');
        tr.className = "hover:bg-orange-50 transition";
        tr.innerHTML = `
            <td class="p-4 font-medium text-gray-800 flex items-center gap-2 align-top">
                <i class="fas fa-user-circle text-gray-400"></i> ${p.name}
            </td>
            <td class="p-4 text-gray-600 font-medium align-top">${p.currentAction}</td>
            <td class="p-4 text-orange-600 font-bold align-top">${recipeName}</td>
            <td class="p-4 text-xs text-gray-500 align-top leading-relaxed break-keep">${invStr}</td>
            <td class="p-4 text-right font-mono text-gray-700 align-top">${cost.toLocaleString()}</td>
            <td class="p-4 align-top">
                <div class="w-full bg-gray-200 rounded-full h-2">
                    <div class="bg-orange-500 h-2 rounded-full transition-all duration-500" style="width: ${p.progress}%"></div>
                </div>
                <div class="text-xs text-right mt-1 text-gray-400">${p.progress}%</div>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function switchTab(tab) {
    ['status', 'logs', 'result'].forEach(t => {
        if (t === tab) {
            $(`view-${t}`).classList.remove('hidden');
            $(`tab-${t}`).classList.add('border-b-2', 'border-orange-500', 'text-orange-600');
            $(`tab-${t}`).classList.remove('text-gray-500');
        } else {
            $(`view-${t}`).classList.add('hidden');
            $(`tab-${t}`).classList.remove('border-b-2', 'border-orange-500', 'text-orange-600');
            $(`tab-${t}`).classList.add('text-gray-500');
        }
    });
}

/**
 * RESULT & RECEIPT
 */
function generateReceipt() {
    const container = $('receiptContent');
    container.innerHTML = '';
    
    const date = new Date();
    $('receiptDate').innerText = `${date.getFullYear()}-${date.getMonth()+1}-${date.getDate()} ${date.getHours()}:${date.getMinutes()}`;
    $('receiptMode').innerText = state.mode === 'individual' ? "INDIVIDUAL" : "CO-OP TEAM";

    let totalCost = 0;

    if (state.mode === 'individual') {
        state.players.forEach(p => {
            totalCost += p.moneySpent;
            const item = document.createElement('div');
            item.className = "flex justify-between border-b border-dashed border-gray-200 pb-2 mb-2";
            item.innerHTML = `
                <div>
                    <div class="font-bold uppercase">${p.name}</div>
                    <div class="text-xs text-gray-500">${p.targetRecipe.name} &rarr; ${p.result.finalDishName}</div>
                </div>
                <div class="text-right">
                    <div class="font-bold">${p.moneySpent.toLocaleString()}</div>
                    <div class="text-xs text-gray-400">${p.result.type.toUpperCase()}</div>
                </div>
            `;
            container.appendChild(item);
        });
    } else {
        // COOP Display (Individual Costs)
        state.players.forEach(p => totalCost += p.moneySpent);
        
        const dishDiv = document.createElement('div');
        dishDiv.className = "mb-4 border-b border-dashed border-black pb-2";
        dishDiv.innerHTML = "<div class='font-bold mb-2'>[ MENU COMPLETED ]</div>";
        state.coopRecipes.forEach(r => {
            dishDiv.innerHTML += `
                <div class="flex justify-between text-sm">
                    <span>${r.name}</span>
                    <span>-> ${r.finalResultName}</span>
                </div>
            `;
        });
        container.appendChild(dishDiv);

        const partDiv = document.createElement('div');
        partDiv.innerHTML = "<div class='font-bold mb-2'>[ CHEFS & COSTS ]</div>";
        state.players.forEach(p => {
             partDiv.innerHTML += `
                <div class="flex justify-between text-sm text-gray-600 mb-1">
                    <div>${p.name} <span class="text-xs">(Lv.${p.stat})</span></div>
                    <div>${p.moneySpent.toLocaleString()}</div>
                </div>
            `;
        });
        container.appendChild(partDiv);
    }

    $('receiptTotalCost').innerText = totalCost.toLocaleString() + " KRW";
}

function exportReceipt() {
    const element = document.getElementById("receiptArea");
    html2canvas(element, { scale: 2 }).then(canvas => {
        const link = document.createElement("a");
        link.download = `cook_receipt_${Date.now()}.png`;
        link.href = canvas.toDataURL();
        link.click();
    });
}

function saveData(type) {
    let data;
    let filename;
    
    if (type === 'roster') {
        data = state.players.map(p => ({ name: p.name, stat: p.stat }));
        filename = "cooking_roster.json";
    } else {
        data = state;
        filename = "save_kitchen.json";
    }

    const blob = new Blob([JSON.stringify(data, null, 2)], {type : 'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
}

function loadData(type) {
    const input = $('fileInput');
    input.setAttribute('data-load-type', type);
    input.click();
}

function handleFileLoad(event) {
    const file = event.target.files[0];
    if (!file) return;

    const type = event.target.getAttribute('data-load-type');
    const reader = new FileReader();
    
    reader.onload = function(e) {
        try {
            const json = JSON.parse(e.target.result);
            if (type === 'roster') {
                if (Array.isArray(json)) {
                    state.players = json.map(j => ({
                        name: j.name,
                        stat: j.stat || 3,
                        moneySpent: 0, inventory: [], targetRecipe: null, currentAction: "대기", 
                        progress: 0, statusLogs: [], result: null, 
                        essentialSuccessCount: 0, essentialFailCount: 0, optionalSuccessCount: 0, cookingStepIndex: 0
                    }));
                    renderRoster();
                    alert("명단을 불러왔습니다.");
                } else {
                    alert("잘못된 명단 파일입니다.");
                }
            } else {
                state = json;
                renderRoster();
                updateTable();
                
                $('logContainer').innerHTML = '';
                state.logs.forEach(l => {
                    const msg = typeof l === 'string' ? l : l.msg;
                    const logType = typeof l === 'string' ? 'normal' : l.type;
                    addLog(msg, logType);
                });

                if (state.status === 'finished') {
                    $('nextBtn').classList.add('hidden');
                    $('finishBtns').classList.remove('hidden');
                    $('inputName').disabled = true;
                    $('inputStat').disabled = true;
                    $('addPlayerBtn').disabled = true;
                    generateReceipt();
                    switchTab('result');
                } else if (state.status !== 'idle') {
                    $('startBtn').classList.add('hidden');
                    $('nextBtn').classList.remove('hidden');
                    $('gameMode').disabled = true;
                    $('inputName').disabled = true;
                    $('inputStat').disabled = true;
                    $('addPlayerBtn').disabled = true;
                    switchTab('status'); 
                } else {
                    $('inputName').disabled = false;
                    $('inputStat').disabled = false;
                    $('addPlayerBtn').disabled = false;
                }
                alert("게임을 불러왔습니다.");
            }
        } catch (err) {
            console.error(err);
            alert("파일을 읽는 중 오류가 발생했습니다.");
        }
    };
    reader.readAsText(file);
    event.target.value = ''; 
}