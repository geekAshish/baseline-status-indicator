import * as vscode from 'vscode';
import { features } from 'web-features';

export function activate(context: vscode.ExtensionContext) {
    function getFeatureData(featureId: string) {
        return features[featureId];
    }

    const hoverProvider = vscode.languages.registerHoverProvider(
        ['css', 'scss', 'less', 'javascript', 'typescript'], 
        {
            provideHover(document, position, token) {
                const range = document.getWordRangeAtPosition(position);
                if (!range) {
                    return null;
                }

                const word = document.getText(range);
                if (!word) {
                    return null;
                }

                const featureData = getFeatureData(word);

                if (featureData && featureData.status) {
                    const status = featureData.status;
                    const content = new vscode.MarkdownString();
                    content.supportHtml = true;
                    content.isTrusted = true;

                    let icon = 'ℹ️';
                    let statusText = 'Not Baseline';
                    let dateText = '';

                    if (status.baseline === 'high') {
                        icon = '✅';
                        statusText = 'Widely Available';
                        dateText = `*(Since ${status.baseline_high_date})*`;
                    } else if (status.baseline === 'low') {
                        icon = '⏳';
                        statusText = 'Newly Available';
                        dateText = `*(Since ${status.baseline_low_date})*`;
                    }

                    content.appendMarkdown(`**Baseline Status:** ${icon} ${statusText}\n`);
                    if(dateText) {
                        content.appendMarkdown(`${dateText}\n\n`);
                    }

                    if (featureData.description) {
                         content.appendMarkdown(`---\n`);
                         content.appendMarkdown(`${featureData.description}`);
                    }
                    
                    return new vscode.Hover(content, range);
                }

                return null;
            }
        }
    );

    context.subscriptions.push(hoverProvider);
}

export function deactivate() {}