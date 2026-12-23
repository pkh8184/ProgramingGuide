# 입력, 화면, 저장 사전
> 키 입력, 글자, 버튼, 장면 전환, 리스트, 파일 저장에 쓰는 함수와 값.

## 키 입력

### Keyboard.current {\bKeyboard\.current\b}
현재 연결된 키보드. 뒤에 키 이름을 붙인다.

```csharp
if (Keyboard.current.spaceKey.isPressed)
{
    Debug.Log("스페이스 누르는 중");
}
```

### 키 이름 (dKey 등) {\.(space|leftArrow|rightArrow|upArrow|downArrow|[a-z])Key\b}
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

## 화면 글자

### text {\.text\b}
`TMP_Text`에 표시되는 문구. 값을 넣으면 화면의 글자가 바뀐다.

```csharp given TMP_Text:scoreText
scoreText.text = "Score 10";
```

## 버튼과 이미지

### onClick.AddListener {\.onClick\.AddListener\(}
버튼을 누르면 실행할 함수를 정한다.

- **넣는 값**: 함수 이름. `( )`를 붙이지 않는다. 붙이면 바로 실행된다.

```csharp given UnityEngine.UI.Button:startButton
startButton.onClick.AddListener(Play);

void Play()
{
    Debug.Log("시작");
}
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

## 장면

### SceneManager.LoadScene {\bSceneManager\.LoadScene\b}
장면을 연다. 지금 열린 장면을 다시 열면 처음부터 시작한다.

- **넣는 값**: 장면 이름. Build Profiles의 장면 목록에 있어야 한다. 단, 지금 열린 장면은 Unity에서 실행할 때 목록에 없어도 다시 열린다.

```csharp
SceneManager.LoadScene("SampleScene");
```

### SceneManager.GetActiveScene {\bSceneManager\.GetActiveScene\(\)(\.name)?}
지금 열려 있는 장면의 정보를 돌려준다. 뒤에 `.name`을 붙이면 장면 이름이다.

```csharp
string sceneName = SceneManager.GetActiveScene().name;
SceneManager.LoadScene(sceneName);   // 다시 시작
```

## 배열과 리스트

### Add {\.Add\(}
리스트의 끝에 넣는다.

```csharp
List<string> items = new List<string>();
items.Add("포션");
```

### Remove {\.Remove\(}
리스트에서 같은 값을 찾아 하나 뺀다. 없으면 아무 일도 일어나지 않는다.

```csharp
List<string> items = new List<string> { "포션", "열쇠" };
items.Remove("포션");   // 열쇠만 남음
```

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

## 리스트 계산

`using System.Linq;`가 필요하다.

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

### Max {\.Max\(}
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

## 파일 저장

### Application.persistentDataPath {\bApplication\.persistentDataPath\b}
게임이 파일을 저장해도 되는 폴더의 위치. PC와 휴대폰에 맞게 자동으로 정해진다.

```csharp
Debug.Log(Application.persistentDataPath);
```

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

### int.Parse {\bint\.Parse\b}
글자로 된 숫자를 정수로 바꾼다. 숫자가 아닌 글자가 있으면 오류가 난다.

```csharp
int score = int.Parse("10");
Debug.Log(score + 5);   // 15
```

### WriteLine {\.WriteLine\(}
`StreamWriter`로 파일에 한 줄을 쓴다.

```csharp given System.IO.StreamWriter:writer
writer.WriteLine("10");
```
