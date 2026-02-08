import * as readline from 'readline';
import fs from 'fs';
import process from 'process';

const rl: readline.Interface = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

const question = (query: string): Promise<string> => 
    new Promise((r) => rl.question(query, (answer: string) => r(answer)));

async function main() {
    while (true) {
        console.log('\nMenu:')
        console.log('1) Adicionar uma tarefa')
        console.log('2} Remover uma tarefa')
        console.log('3) Editar uma tarefa')
        console.log('4) Sair')
        
        const option: string = await question('Selecione uma opção:')

        if (option === '4') {
            break;
        }

        if (option === '1') {
            //
        } else if (option === '2') {
            //
        } else if (option === '3') {
            //
        }
    }

    rl.close()
}

main().catch(err => {
    console.log(`Ops! ${err}`); rl.close(); process.exit();
})