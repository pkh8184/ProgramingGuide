# 입력, 화면, 저장 사전
> 키 입력, 글자, 버튼, 장면 전환, 리스트, 파일 저장에 쓰는 함수와 값.

## Keyboard: 키 입력

### Keyboard.current {\bKeyboard\.current\b}
현재 연결된 키보드. 뒤에 키 이름을 붙인다.

```csharp
if (Keyboard.current.spaceKey.isPressed)
{
    Debug.Log("스페이스 누르는 중");
}
```

### 키 이름 (dKey 등) {\.(space|escape|leftArrow|rightArrow|upArrow|downArrow|leftShift|[a-z])Key\b}
확인할 키. 알파벳은 `aKey`, `dKey`처럼 쓰고, 스페이스는 `spaceKey`, 방향키는 `leftArrowKey`처럼 쓴다.

```csharp
if (Keyboard.current.aKey.isPressed || Keyboard.current.leftArrowKey.isPressed)
{
    Debug.Log("왼쪽");
}
```

### isPressed {\.isPressed\b}
누르고 있는 동안 계속 `true`다. 이동에 쓴다.

```csharp
if (Keyboard.current.dKey.isPressed)
{
    Debug.Log("오른쪽으로 이동 중");
}
```

### wasPressedThisFrame {\.wasPressedThisFrame\b}
누른 순간에만 `true`다. 점프, 공격처럼 한 번만 실행할 때 쓴다.

```csharp
if (Keyboard.current.spaceKey.wasPressedThisFrame)
{
    Debug.Log("점프");
}
```

## Mouse와 InputAction

### Mouse.current {\bMouse\.current\b}
현재 연결된 마우스.

### leftButton {\.leftButton\b}
마우스 왼쪽 버튼.

### ReadValue {\.ReadValue\(}
마우스 위치처럼 지금 입력된 값을 읽는다.

### InputAction {\bInputAction\b}
Inspector에서 키를 정할 수 있는 입력 동작.

### Enable, Disable {\.(Enable|Disable)\(}
입력 동작을 켜고 끈다. 켜지 않으면 반응하지 않는다.

### WasPressedThisFrame {\.WasPressedThisFrame\(}
InputAction을 누른 순간에만 참이다.

## 글자, 이미지, 이벤트

### text {\.text\b}
`TMP_Text`에 표시되는 문구. 값을 넣으면 화면의 글자가 바뀐다.

```csharp given TMP_Text:scoreText
scoreText.text = "Score 10";
```

### fillAmount {\.fillAmount\b}
Image를 얼마나 채워 보일지 정한다. `0`은 비어 있고 `1`은 가득 찬 상태다.

- Image Type이 **Filled**일 때만 모양이 바뀐다.

```csharp given UnityEngine.UI.Image:bar
bar.fillAmount = 0.5f;   // 절반
```

### Invoke {\.Invoke\(}
`UnityEvent`에 연결된 함수를 모두 실행한다.

```csharp given UnityEngine.Events.UnityEvent:onOpen
onOpen.Invoke();
```

### SetText {\bSetText\b}
TMP 글자를 바꾼다. `SetText("{0}", 5)`처럼 숫자를 넣으면 새 글자를 만들지 않는다.

## SceneManager: 장면

### SceneManager.LoadScene {\bSceneManager\.LoadScene\b}
장면을 연다. 지금 열린 장면을 다시 열면 처음부터 시작한다.

- **넣는 값**: 장면 이름. Build Profiles의 장면 목록에 있어야 한다. 단, 지금 열린 장면은 Unity에서 실행할 때 목록에 없어도 다시 열린다.

```csharp
SceneManager.LoadScene("SampleScene");
```

### SceneManager.LoadSceneAsync {\bSceneManager\.LoadSceneAsync\b}
게임을 멈추지 않고 장면을 불러온다.

### SceneManager.GetActiveScene {\bSceneManager\.GetActiveScene\(\)(\.name)?}
지금 열려 있는 장면의 정보를 돌려준다. 뒤에 `.name`을 붙이면 장면 이름이다.

```csharp
string sceneName = SceneManager.GetActiveScene().name;
SceneManager.LoadScene(sceneName);   // 다시 시작
```

### isDone {\.isDone\b}
불러오기가 끝났는지 알려 준다.

### progress {\.progress\b}
불러온 정도. 장면은 0.9까지 오른 뒤 열린다.

### allowSceneActivation {\ballowSceneActivation\b}
다 불러온 장면을 바로 열지 정한다. `false`면 진행률이 0.9에서 기다리고, `true`로 바꾸면 열린다.

## Application: 앱

### Application.persistentDataPath {\bApplication\.persistentDataPath\b}
게임이 파일을 저장해도 되는 폴더의 위치. PC와 휴대폰에 맞게 자동으로 정해진다.

```csharp
Debug.Log(Application.persistentDataPath);
```

### Application.Quit {\bApplication\.Quit\b}
게임을 끝낸다. Unity 편집기 안에서는 동작하지 않는다.

## 배열과 리스트

### Add {\.Add\(}
리스트의 끝에 넣는다.

```csharp
List<string> items = new List<string>();
items.Add("포션");
```

### AddRange {\.AddRange\(}
다른 묶음의 내용을 모두 뒤에 붙인다.

```csharp given List<int>:all List<int>:more
all.AddRange(more);
```

### Insert {\.Insert\(}
원하는 자리에 넣는다. 뒤의 것은 한 칸씩 밀린다.

- **비교**: 맨 뒤에 넣는 `Add`가 더 빠르다.

```csharp given List<string>:items
items.Insert(0, "열쇠");   // 맨 앞에 넣기
```

### Remove {\.Remove\(}
리스트에서 같은 값을 찾아 하나 뺀다. 없으면 아무 일도 일어나지 않는다.

```csharp
List<string> items = new List<string> { "포션", "열쇠" };
items.Remove("포션");   // 열쇠만 남음
```

### RemoveAt {\.RemoveAt\(}
리스트에서 정한 번호의 것을 뺀다.

### GetLength {\.GetLength\(}
`int[,]`처럼 줄과 칸이 있는 배열의 크기. 0은 줄의 수, 1은 칸의 수다.

### Clear {(?<!StageProgress)\.Clear\(}
들어 있던 내용을 모두 비운다.

### Contains {\.Contains\(}
리스트에 값이 들어 있는지 `true` 또는 `false`로 돌려준다.

```csharp
List<string> items = new List<string> { "열쇠" };

if (items.Contains("열쇠"))
{
    Debug.Log("문을 연다");
}
```

### Count {\.Count\b}
리스트에 든 개수.

```csharp
List<string> items = new List<string> { "포션", "열쇠" };
Debug.Log(items.Count);   // 2
```

### Length {\.Length\b}
배열에 든 개수.

```csharp
List<string> items = new List<string>();
items.Add("포션");
items.Add("열쇠");
items.Remove("포션");

Debug.Log(items.Count);              // 1
Debug.Log(items.Contains("열쇠"));   // True

int[] scores = { 10, 20, 30 };
Debug.Log(scores.Length);            // 3
```

### Sort {\.Sort\(}
작은 것부터 순서대로 정렬한다. 원래 리스트가 바뀐다.

```csharp
List<int> scores = new List<int> { 30, 10, 20 };
scores.Sort();                            // 10, 20, 30
scores.Sort((a, b) => b.CompareTo(a));    // 30, 20, 10
```

### CompareTo {\.CompareTo\(}
두 값의 순서를 비교한다. 앞이면 음수, 같으면 0, 뒤면 양수다.

```csharp
int order = 3.CompareTo(5);   // 음수
```

### Reverse {\.Reverse\(}
순서를 거꾸로 바꾼다.

```csharp given List<int>:scores
scores.Reverse();
```

### IndexOf {\.IndexOf\(}
몇 번째에 있는지 찾는다. 없으면 `-1`이다.

```csharp given List<string>:items
int index = items.IndexOf("열쇠");
```

### FindIndex, Find (리스트) {(?<!GameObject)\.(FindIndex|Find)\(}
조건에 맞는 첫 번째를 찾는다. `FindIndex`는 위치, `Find`는 내용을 돌려준다.

```csharp given List<int>:scores
int index = scores.FindIndex(score => score > 50);
```

### Array.IndexOf {\bArray\.IndexOf\(}
배열에서 값이 있는 칸의 번호를 돌려준다. 없으면 -1이다. `using System;`이 필요하다.

### Array.Sort {\bArray\.Sort\b}
배열을 작은 값부터 정렬한다. 원래 배열이 바뀐다.

```csharp file
using System;
using UnityEngine;

public class ArraySortExample : MonoBehaviour
{
    private void Start()
    {
        int[] scores = { 30, 10, 20 };
        Array.Sort(scores);
        Debug.Log(string.Join(" ", scores));
    }
}
```

## Dictionary, Queue, Stack

### ContainsKey {\.ContainsKey\(}
Dictionary에 그 열쇠가 있는지 확인한다.

- **비교**: 값도 필요하면 `TryGetValue`가 한 번에 끝난다.

```csharp given Dictionary<string,int>:prices
if (!prices.ContainsKey("물약"))
{
    prices.Add("물약", 50);
}
```

### TryGetValue {\.TryGetValue\(}
Dictionary에 키가 있으면 참을 돌려주고 값을 `out` 변수에 담는다.

### Keys, Values {\.(Keys|Values)\b}
Dictionary의 열쇠만, 또는 값만 모은 것.

```csharp given Dictionary<string,int>:prices
foreach (string item in prices.Keys)
{
    Debug.Log(item);
}
```

### Enqueue, Dequeue {\.(Enqueue|Dequeue)\(}
Queue의 뒤에 넣고, 앞에서 꺼낸다.

### Push, Pop {\.(Push|Pop)\(}
Stack의 위에 넣고, 위에서 꺼낸다.

### Peek {\.Peek\(}
Queue나 Stack에서 다음에 나올 것을 꺼내지 않고 보기만 한다. 비어 있으면 오류가 난다.

### UnionWith, ExceptWith, IntersectWith {\.(UnionWith|ExceptWith|IntersectWith)\(}
HashSet에 다른 묶음을 합치거나, 상대에게 있는 것을 빼거나, 양쪽에 있는 것만 남긴다. 원본이 바뀐다.

### SetEquals {\.SetEquals\(}
HashSet의 내용이 다른 묶음과 같은지 순서와 상관없이 비교한다.

## LINQ: 고르기와 계산

`using System.Linq;`가 필요하다. 읽기 쉽지만 메모리를 쓰므로 `Update`에서는 피한다. [비교: 성능 개선](compare-speed.html)

### Where {\.Where\(}
조건에 맞는 것만 고른다.

```csharp file
using System.Collections.Generic;
using System.Linq;
using UnityEngine;

public class WhereWord : MonoBehaviour
{
    private void Start()
    {
        List<int> scores = new List<int> { 30, 80, 60 };
        List<int> high = scores.Where(score => score >= 50).ToList();
        Debug.Log(high.Count);   // 2
    }
}
```

### Select {\.Select\(}
하나하나를 다른 값으로 바꾼다.

```csharp file
using System.Linq;
using UnityEngine;

public class SelectWord : MonoBehaviour
{
    private void Start()
    {
        int[] prices = { 10, 20 };
        int[] doubled = prices.Select(price => price * 2).ToArray();
        Debug.Log(doubled[1]);   // 40
    }
}
```

### OrderBy, OrderByDescending {\.OrderBy(Descending)?\(}
정한 기준으로 정렬한 결과를 만든다. `Descending`은 큰 것부터다.

- **비교**: `Sort`와 달리 원래 리스트는 그대로다.

```csharp file
using System.Linq;
using UnityEngine;

public class OrderWord : MonoBehaviour
{
    private void Start()
    {
        int[] scores = { 30, 80, 60 };
        int best = scores.OrderByDescending(score => score).First();
        Debug.Log(best);   // 80
    }
}
```

### First, FirstOrDefault {\.First(OrDefault)?\(}
첫 번째를 가져온다. 없으면 `First`는 오류, `FirstOrDefault`는 0이나 `null`이다.

```csharp file
using System.Linq;
using UnityEngine;

public class FirstWord : MonoBehaviour
{
    private void Start()
    {
        int[] scores = { 30, 80 };
        Debug.Log(scores.FirstOrDefault(score => score > 90));   // 0
    }
}
```

### Any, All {\.(Any|All)\(}
`Any`는 하나라도 맞는지, `All`은 모두 맞는지 확인한다.

```csharp file
using System.Linq;
using UnityEngine;

public class AnyWord : MonoBehaviour
{
    private void Start()
    {
        int[] hps = { 0, 0, 30 };
        Debug.Log(hps.Any(hp => hp > 0));   // True
        Debug.Log(hps.All(hp => hp > 0));   // False
    }
}
```

### Sum {\.Sum\(}
묶음에 든 숫자를 모두 더한다.

```csharp file
using System.Linq;
using UnityEngine;

public class SumWord : MonoBehaviour
{
    private void Start()
    {
        int[] scores = { 10, 20, 30 };
        Debug.Log(scores.Sum());   // 60
    }
}
```

### Max {(?<!Mathf?)\.Max\(}
묶음에서 가장 큰 숫자를 찾는다. 비어 있으면 오류가 난다.

```csharp file
using System.Linq;
using UnityEngine;

public class MaxWord : MonoBehaviour
{
    private void Start()
    {
        int[] scores = { 10, 20, 30 };
        Debug.Log(scores.Max());   // 30
    }
}
```

### ToList, ToArray {\.To(List|Array)\(}
고른 결과를 리스트나 배열로 만든다.

```csharp file
using System.Collections.Generic;
using System.Linq;
using UnityEngine;

public class ToListWord : MonoBehaviour
{
    private void Start()
    {
        int[] numbers = { 1, 2, 3 };
        List<int> list = numbers.ToList();
        Debug.Log(list.Count);
    }
}
```

## string: 글자 다루기

### ToString {\.ToString\(}
값을 글자로 바꾼다. 소괄호에 형식을 넣을 수 있다.

| 형식 | 1234.5의 결과 |
|---|---|
| `"N0"` | 1,234 또는 1,235 (쉼표) |
| `"F2"` | 1234.50 (소수 두 자리) |

```csharp
int gold = 12345;
string label = gold.ToString("N0");   // 12,345
```

### int.Parse {\bint\.Parse\b}
글자로 된 숫자를 정수로 바꾼다. 숫자가 아닌 글자가 있으면 오류가 난다.

```csharp
int score = int.Parse("10");
Debug.Log(score + 5);   // 15
```

### int.TryParse {\b(int|float)\.TryParse\b}
글자를 숫자로 바꾼다. 실패하면 오류 대신 `false`를 돌려준다.

- **비교**: 직접 입력받은 글자는 `Parse`보다 안전하다.

```csharp given string:typed
if (int.TryParse(typed, out int amount))
{
    Debug.Log(amount);
}
```

### Split {\.Split\(}
글자를 기준 기호로 잘라 배열로 만든다.

```csharp
string[] parts = "검,방패,물약".Split(',');
Debug.Log(parts[1]);   // 방패
```

### Replace {\.Replace\(}
글자의 일부를 다른 것으로 바꾼다. 결과를 다시 넣어야 한다.

```csharp
string line = "안녕 {이름}";
line = line.Replace("{이름}", "용사");
```

### Substring {\.Substring\(}
글자의 일부만 잘라 낸다. 넣는 값은 시작 위치와 길이다.

```csharp
string code = "KR-1234".Substring(0, 2);   // KR
```

### ToUpper, ToLower {\.To(Upper|Lower)\(}
영어를 모두 대문자나 소문자로 바꾼다.

```csharp
string upper = "start".ToUpper();   // START
```

### Trim {\.Trim\(}
글자 앞뒤의 빈칸을 없앤다.

### string.IsNullOrWhiteSpace {\bstring\.IsNullOrWhiteSpace\b}
글자가 비어 있거나 빈칸뿐인지 확인한다.

### Append {\.Append\(}
`StringBuilder` 뒤에 글자를 붙인다.

```csharp file
using System.Text;
using UnityEngine;

public class AppendWord : MonoBehaviour
{
    private void Start()
    {
        StringBuilder log = new StringBuilder();
        for (int i = 0; i < 100; i++)
        {
            log.Append(i).Append(", ");
        }
        Debug.Log(log.ToString());
    }
}
```

### string.Join {\bstring\.Join\b}
여러 값을 사이에 넣을 글자로 이어 글 하나로 만든다. `string.Join(" ", values)`처럼 쓴다.

### string.CompareOrdinal {\bstring\.CompareOrdinal\b}
두 글의 순서를 글자 번호로 비교한다. 앞이면 음수, 같으면 0, 뒤면 양수다.

### char.IsDigit, IsLetter, IsUpper, IsLower {\bchar\.Is\w+}
글자 하나가 숫자인지, 문자인지, 대문자인지, 소문자인지 확인한다.

```csharp
Debug.Log(char.IsDigit('7'));   // True
```

### ToCharArray {\.ToCharArray\(}
글자를 `char` 배열로 바꾼다. `string`은 한 글자만 바꿀 수 없어서 배열로 옮겨 고친다.

```csharp
char[] letters = "검".ToCharArray();
```

## PlayerPrefs: 간단한 저장

### PlayerPrefs.SetInt, GetInt {\bPlayerPrefs\.(Set|Get)Int\b}
정수를 저장하고 읽는다. 읽을 때 두 번째 값은 저장된 것이 없을 때 쓸 값이다.

### PlayerPrefs.SetFloat, GetFloat {\bPlayerPrefs\.(Set|Get)Float\b}
소수를 저장하고 읽는다.

### PlayerPrefs.SetString {\bPlayerPrefs\.SetString\b}
글자를 저장한다. 읽을 때는 `GetString`을 쓴다.

### PlayerPrefs.GetString {\bPlayerPrefs\.GetString\b}
저장한 글자를 읽는다. 두 번째 값은 저장한 것이 없을 때 쓴다.

```csharp
string player = PlayerPrefs.GetString("Name", "이름 없음");
```

### PlayerPrefs.Save {\bPlayerPrefs\.Save\b}
저장한 값을 바로 파일에 쓴다.

### PlayerPrefs.HasKey {\bPlayerPrefs\.HasKey\b}
그 이름으로 저장한 값이 있는지 확인한다.

```csharp
bool isFirstPlay = !PlayerPrefs.HasKey("Played");
```

### PlayerPrefs.DeleteKey, DeleteAll {\bPlayerPrefs\.Delete(Key|All)\b}
저장한 값을 지운다. `DeleteAll`은 전부 지우므로 조심한다.

```csharp
PlayerPrefs.DeleteKey("BestScore");
```

## 파일 저장

### JsonUtility.ToJson {\bJsonUtility\.ToJson\b}
데이터를 JSON 글자로 바꾼다.

### JsonUtility.FromJson {\bJsonUtility\.FromJson\b}
JSON 글자를 데이터로 되돌린다.

### Path.Combine {\bPath\.Combine\b}
폴더와 파일 이름을 이어 파일 위치를 만든다. `using System.IO;`가 필요하다.

```csharp
string path = System.IO.Path.Combine(Application.persistentDataPath, "score.txt");
```

### File.WriteAllText {\bFile\.WriteAllText\b}
파일에 글자를 쓴다. 이미 있던 내용은 지워진다. `using System.IO;`가 필요하다.

- **넣는 값**: 파일 위치, 저장할 글자

```csharp given string:path
System.IO.File.WriteAllText(path, "10");
```

### File.ReadAllText {\bFile\.ReadAllText\b}
파일의 내용을 모두 읽는다. 파일이 없으면 오류가 난다.

- **돌려주는 값**: 파일 내용 (`string`)

```csharp given string:path
if (System.IO.File.Exists(path))
{
    string saved = System.IO.File.ReadAllText(path);
    int score = int.Parse(saved);
    Debug.Log(score);
}
```

### File.Exists {\bFile\.Exists\b}
파일이 있는지 확인한다. 결과는 `true` 또는 `false`다.

```csharp given string:path
Debug.Log(System.IO.File.Exists(path));
```

### WriteLine {\.WriteLine\(}
`StreamWriter`로 파일에 한 줄을 쓴다.

```csharp given System.IO.StreamWriter:writer
writer.WriteLine("10");
```

### Message {\.Message\b}
오류의 내용을 설명하는 글자.

### Resources.Load {\bResources\.Load\b}
`Assets/Resources` 폴더의 파일을 이름으로 불러온다.

- **주의**: 이 폴더의 파일은 쓰지 않아도 모두 앱에 들어간다. 직접 연결하는 것이 낫다.

```csharp
Sprite icon = Resources.Load<Sprite>("Icons/Potion");
```

### File.Delete {\bFile\.Delete\b}
파일을 지운다. 되돌릴 수 없다. 파일이 없으면 아무 일도 하지 않는다.

### File.Copy {\bFile\.Copy\b}
파일을 복사한다. 셋째 값이 `true`면 이미 있는 파일을 덮어쓴다.

## Console: Unity 밖에서 입력과 출력

### Console {\bConsole\b}
Unity가 아닌 일반 C# 프로그램의 검은 창. 온라인 시험에서 입력을 읽고 답을 적을 때 쓴다. `using System;`이 필요하다.

```csharp
System.Console.WriteLine("답");
```

### Console.ReadLine {\.ReadLine\(}
입력 한 줄을 글자로 읽는다. 더 읽을 줄이 없으면 `null`이다.

```csharp
string line = System.Console.ReadLine();
```

### Console.Write {(?<=Console)\.Write\(}
줄을 바꾸지 않고 적는다. `WriteLine`은 적은 뒤 줄을 바꾼다.

```csharp
System.Console.Write("10 ");
```

### StringSplitOptions.RemoveEmptyEntries {\bStringSplitOptions\.RemoveEmptyEntries\b}
글자를 자를 때 빈 조각을 버린다. 빈칸이 두 개 이어진 입력에서 쓴다.

```csharp
string[] parts = "3  5".Split(' ', System.StringSplitOptions.RemoveEmptyEntries);   // 2개
```
